#!/usr/bin/env node
/**
 * gdrive-lecture-sync
 * Git-like state-tracked synchronization between local git-ignored lecture notes
 * and Google Drive ("Lecture notes" folder) using the `gdrive` CLI.
 *
 * Commands:
 *   node sync.js status [--remote] [--json]
 *   node sync.js push [--dry-run] [--delete]
 *   node sync.js pull [--dry-run] [--force]
 *   node sync.js sync [--dry-run]
 *   node sync.js seed --folder-map <path> --upload-state <path> --root-id <id>
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const WORKSPACE_ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const MANIFEST_PATH = path.resolve(__dirname, '..', 'manifest.json');
const SEMESTER_RE = /^Y\d+S\d+$/;
const FOLDER_MIME = 'application/vnd.google-apps.folder';
const RETRY_DELAYS_MS = [5000, 10000, 15000, 25000, 35000, 45000, 60000, 60000];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function normPosix(p) {
  return p.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
}

function sha256File(absPath) {
  const hash = crypto.createHash('sha256');
  const buf = fs.readFileSync(absPath);
  hash.update(buf);
  return hash.digest('hex');
}

function sleepMs(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function loadManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return {
      version: 1,
      rootFolderName: 'Lecture notes',
      rootFolderId: null,
      lastSyncAt: null,
      folders: {},
      dirAliases: {},
      files: {},
    };
  }
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
}

function saveManifest(manifest) {
  manifest.lastSyncAt = new Date().toISOString();
  // Sort keys deterministically for clean git diffs
  const sortObj = (obj) =>
    Object.fromEntries(Object.keys(obj).sort().map((k) => [k, obj[k]]));
  const ordered = {
    version: manifest.version || 1,
    rootFolderName: manifest.rootFolderName || 'Lecture notes',
    rootFolderId: manifest.rootFolderId,
    lastSyncAt: manifest.lastSyncAt,
    folders: sortObj(manifest.folders || {}),
    dirAliases: sortObj(manifest.dirAliases || {}),
    files: sortObj(manifest.files || {}),
  };
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(ordered, null, 2) + '\n', 'utf8');
}

function runGdrive(args, { allowRetry = true } = {}) {
  for (let attempt = 0; attempt <= (allowRetry ? RETRY_DELAYS_MS.length : 0); attempt++) {
    const res = spawnSync('gdrive', args, {
      cwd: WORKSPACE_ROOT,
      encoding: 'utf8',
      windowsHide: true,
      maxBuffer: 20 * 1024 * 1024,
    });
    const stdout = res.stdout || '';
    const stderr = res.stderr || '';
    const combined = `${stdout}\n${stderr}`;

    if (res.status === 0) {
      return stdout.trim();
    }

    // Security policy / auth errors must surface immediately without retrying
    if (/violates the current security policy|needs authentication|no credentials found/i.test(combined)) {
      const err = new Error(combined.trim());
      err.isPolicyOrAuth = true;
      throw err;
    }

    const isTransient = /RATE_LIMIT_EXCEEDED|rateLimitExceeded|429|Quota exceeded|500|502|503|504|timeout|EOF/i.test(
      combined
    );
    if (allowRetry && isTransient && attempt < RETRY_DELAYS_MS.length) {
      const delay = RETRY_DELAYS_MS[attempt];
      console.error(`[retry ${attempt + 1}] Transient Drive error, waiting ${delay / 1000}s...`);
      sleepMs(delay);
      continue;
    }

    throw new Error(`gdrive ${args.join(' ')} failed (exit ${res.status}):\n${combined.trim()}`);
  }
}

function getSemesterDirs() {
  return fs
    .readdirSync(WORKSPACE_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && SEMESTER_RE.test(d.name))
    .map((d) => d.name)
    .sort();
}

function listLocalIgnoredFiles() {
  const semesters = getSemesterDirs();
  if (semesters.length === 0) return [];
  const res = spawnSync(
    'git',
    ['-c', 'core.quotePath=false', 'ls-files', '--others', '--ignored', '--exclude-standard', ...semesters],
    {
      cwd: WORKSPACE_ROOT,
      encoding: 'utf8',
      windowsHide: true,
      maxBuffer: 20 * 1024 * 1024,
    }
  );
  if (res.status !== 0) {
    throw new Error(`git ls-files failed: ${res.stderr}`);
  }
  return res.stdout
    .split(/\r?\n/)
    .map((line) => normPosix(line.trim()))
    .filter(Boolean)
    .sort();
}

/**
 * Resolve a local relative directory (e.g. "Y1S1/CCA101/Sub") to its Drive relative path
 * (e.g. "Y1S1/CCA101 Principle of Programming/Sub") using dirAliases or workspace .md filenames.
 */
function resolveDriveDir(localDir, manifest) {
  const norm = normPosix(localDir);
  if (manifest.dirAliases && manifest.dirAliases[norm]) {
    return manifest.dirAliases[norm];
  }
  const parts = norm.split('/');
  if (parts.length < 2) return norm;

  const sem = parts[0];
  const subj = parts[1];
  const rest = parts.slice(2);
  const subjKey = `${sem}/${subj}`;

  let driveSubj = subj;
  if (manifest.dirAliases && manifest.dirAliases[subjKey]) {
    const mapped = manifest.dirAliases[subjKey];
    driveSubj = mapped.startsWith(`${sem}/`) ? mapped.slice(sem.length + 1) : mapped;
  } else {
    // Auto-discover "<CODE> <Name>.md" in the semester folder if local dir is just "<CODE>"
    const semPath = path.join(WORKSPACE_ROOT, sem);
    if (fs.existsSync(semPath)) {
      const mdMatch = fs
        .readdirSync(semPath)
        .find((f) => f.endsWith('.md') && f.startsWith(`${subj} `));
      if (mdMatch) {
        driveSubj = mdMatch.slice(0, -3);
        manifest.dirAliases = manifest.dirAliases || {};
        manifest.dirAliases[subjKey] = `${sem}/${driveSubj}`;
      }
    }
  }

  return [sem, driveSubj, ...rest].join('/');
}

/**
 * Map a Drive relative path ("Y1S1/CCA101 Principle of Programming/file.pdf")
 * back to the local workspace relative path ("Y1S1/CCA101/file.pdf").
 */
function resolveLocalPath(driveFilePath, manifest) {
  // Check exact match in manifest first
  for (const [localPath, entry] of Object.entries(manifest.files || {})) {
    if (entry.drivePath === driveFilePath) return localPath;
  }
  // Check reverse dirAliases (longest prefix first)
  const norm = normPosix(driveFilePath);
  const aliases = Object.entries(manifest.dirAliases || {}).sort((a, b) => b[1].length - a[1].length);
  for (const [localDir, driveDir] of aliases) {
    if (norm.startsWith(`${driveDir}/`)) {
      return `${localDir}${norm.slice(driveDir.length)}`;
    }
  }
  return norm;
}

function ensureDriveFolder(driveDir, manifest, dryRun) {
  const norm = normPosix(driveDir);
  if (!norm) return manifest.rootFolderId;
  if (manifest.folders[norm]) return manifest.folders[norm];

  const parts = norm.split('/');
  let currentPath = '';
  let parentId = manifest.rootFolderId;

  for (const segment of parts) {
    currentPath = currentPath ? `${currentPath}/${segment}` : segment;
    if (manifest.folders[currentPath]) {
      parentId = manifest.folders[currentPath];
      continue;
    }
    if (dryRun) {
      console.log(`[dry-run] mkdir "${currentPath}"`);
      parentId = `<dry-run:${currentPath}>`;
      continue;
    }
    // Check if folder already exists in Drive under parentId
    const lsRaw = runGdrive(['readonly', 'ls', parentId, '--json']);
    const items = lsRaw ? JSON.parse(lsRaw) : [];
    const existing = items.find((it) => it.name === segment && it.mimeType === FOLDER_MIME);
    if (existing) {
      manifest.folders[currentPath] = existing.id;
      saveManifest(manifest);
      parentId = existing.id;
      continue;
    }
    const out = runGdrive(['mutate', 'mkdir', segment, '--parent', parentId]);
    const match = out.match(/\(ID:\s*([A-Za-z0-9_-]+)\)/);
    if (!match) throw new Error(`Could not parse folder ID from mkdir output: ${out}`);
    manifest.folders[currentPath] = match[1];
    saveManifest(manifest);
    console.log(`[mkdir] ${currentPath} -> ${match[1]}`);
    parentId = match[1];
  }
  return parentId;
}

/**
 * Recursively walk Google Drive under rootFolderId to build a snapshot of remote folders and files.
 */
function fetchRemoteTree(rootFolderId) {
  const remoteFolders = {}; // driveRelDir -> folderId
  const remoteFiles = {}; // driveRelPath -> { id, name, parentId, size, modifiedTime }

  function walk(folderId, prefix) {
    const raw = runGdrive(['readonly', 'ls', folderId, '--json']);
    const items = raw ? JSON.parse(raw) : [];
    for (const item of items) {
      const rel = prefix ? `${prefix}/${item.name}` : item.name;
      if (item.mimeType === FOLDER_MIME) {
        remoteFolders[rel] = item.id;
        walk(item.id, rel);
      } else {
        remoteFiles[rel] = {
          id: item.id,
          name: item.name,
          parentId: folderId,
          size: item.size ? Number(item.size) : null,
          modifiedTime: item.modifiedTime || null,
        };
      }
    }
  }

  walk(rootFolderId, '');
  return { remoteFolders, remoteFiles };
}

// ---------------------------------------------------------------------------
// Diff computation
// ---------------------------------------------------------------------------

function computeLocalDiff(manifest) {
  const localList = listLocalIgnoredFiles();
  const localSet = new Set(localList);

  const added = [];
  const modified = [];
  const deleted = [];
  const clean = [];

  for (const rel of localList) {
    const abs = path.join(WORKSPACE_ROOT, rel);
    const stat = fs.statSync(abs);
    const tracked = manifest.files[rel];
    if (!tracked) {
      added.push({ localPath: rel, size: stat.size });
      continue;
    }
    // Fast-path size check, then SHA-256 verification
    const hash = sha256File(abs);
    if (hash !== tracked.sha256) {
      modified.push({
        localPath: rel,
        fileId: tracked.fileId,
        oldSize: tracked.size,
        newSize: stat.size,
        newSha256: hash,
      });
    } else {
      clean.push(rel);
    }
  }

  for (const [rel, entry] of Object.entries(manifest.files)) {
    if (!localSet.has(rel)) {
      deleted.push({ localPath: rel, fileId: entry.fileId, drivePath: entry.drivePath });
    }
  }

  return { added, modified, deleted, clean, totalLocal: localList.length };
}

function computeRemoteDiff(manifest, remoteFiles) {
  const trackedByDrivePath = {};
  for (const [localPath, entry] of Object.entries(manifest.files)) {
    trackedByDrivePath[entry.drivePath] = { localPath, ...entry };
  }

  const remoteAdded = [];
  const remoteModified = [];
  const remoteDeleted = [];

  for (const [drivePath, rFile] of Object.entries(remoteFiles)) {
    const tracked = trackedByDrivePath[drivePath];
    if (!tracked) {
      remoteAdded.push({
        drivePath,
        localPath: resolveLocalPath(drivePath, manifest),
        ...rFile,
      });
      continue;
    }
    const sizeChanged = rFile.size !== null && tracked.size !== null && rFile.size !== tracked.size;
    const mtimeNewer =
      rFile.modifiedTime &&
      tracked.remoteModifiedTime &&
      Date.parse(rFile.modifiedTime) > Date.parse(tracked.remoteModifiedTime) + 2000;
    const idChanged = rFile.id !== tracked.fileId;

    if (sizeChanged || mtimeNewer || idChanged) {
      remoteModified.push({
        drivePath,
        localPath: tracked.localPath,
        ...rFile,
      });
    }
  }

  for (const [drivePath, tracked] of Object.entries(trackedByDrivePath)) {
    if (!remoteFiles[drivePath]) {
      remoteDeleted.push({
        drivePath,
        localPath: tracked.localPath,
        fileId: tracked.fileId,
      });
    }
  }

  return { remoteAdded, remoteModified, remoteDeleted };
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

function cmdStatus(flags) {
  const manifest = loadManifest();
  const localDiff = computeLocalDiff(manifest);
  let remoteDiff = null;

  if (flags.remote) {
    if (!manifest.rootFolderId) {
      throw new Error('manifest.json has no rootFolderId. Run push or seed first.');
    }
    const { remoteFiles } = fetchRemoteTree(manifest.rootFolderId);
    remoteDiff = computeRemoteDiff(manifest, remoteFiles);
  }

  if (flags.json) {
    console.log(JSON.stringify({ manifestRootId: manifest.rootFolderId, localDiff, remoteDiff }, null, 2));
    return;
  }

  console.log(`Drive root: ${manifest.rootFolderName} (${manifest.rootFolderId || 'not initialized'})`);
  console.log(`Tracked files: ${Object.keys(manifest.files).length} | Local ignored files: ${localDiff.totalLocal}`);
  console.log(`Last sync: ${manifest.lastSyncAt || 'never'}`);
  console.log('');

  if (
    localDiff.added.length === 0 &&
    localDiff.modified.length === 0 &&
    localDiff.deleted.length === 0
  ) {
    console.log('Local state: clean (matches manifest).');
  } else {
    if (localDiff.added.length) {
      console.log(`Local added (${localDiff.added.length}):`);
      localDiff.added.forEach((f) => console.log(`  + ${f.localPath}`));
    }
    if (localDiff.modified.length) {
      console.log(`Local modified (${localDiff.modified.length}):`);
      localDiff.modified.forEach((f) => console.log(`  M ${f.localPath}`));
    }
    if (localDiff.deleted.length) {
      console.log(`Local deleted (${localDiff.deleted.length}):`);
      localDiff.deleted.forEach((f) => console.log(`  - ${f.localPath}`));
    }
  }

  if (remoteDiff) {
    console.log('');
    if (
      remoteDiff.remoteAdded.length === 0 &&
      remoteDiff.remoteModified.length === 0 &&
      remoteDiff.remoteDeleted.length === 0
    ) {
      console.log('Remote state: clean (matches manifest).');
    } else {
      if (remoteDiff.remoteAdded.length) {
        console.log(`Remote added (${remoteDiff.remoteAdded.length}):`);
        remoteDiff.remoteAdded.forEach((f) => console.log(`  <+ ${f.drivePath} -> ${f.localPath}`));
      }
      if (remoteDiff.remoteModified.length) {
        console.log(`Remote modified (${remoteDiff.remoteModified.length}):`);
        remoteDiff.remoteModified.forEach((f) => console.log(`  <M ${f.drivePath}`));
      }
      if (remoteDiff.remoteDeleted.length) {
        console.log(`Remote deleted (${remoteDiff.remoteDeleted.length}):`);
        remoteDiff.remoteDeleted.forEach((f) => console.log(`  <- ${f.drivePath}`));
      }
    }
  }
}

function cmdPush(flags) {
  const manifest = loadManifest();
  if (!manifest.rootFolderId) {
    if (flags.dryRun) {
      console.log(`[dry-run] Would create root folder "${manifest.rootFolderName}"`);
    } else {
      const out = runGdrive(['mutate', 'mkdir', manifest.rootFolderName]);
      const m = out.match(/\(ID:\s*([A-Za-z0-9_-]+)\)/);
      if (!m) throw new Error(`Could not parse root folder ID: ${out}`);
      manifest.rootFolderId = m[1];
      saveManifest(manifest);
    }
  }

  const diff = computeLocalDiff(manifest);
  if (diff.added.length === 0 && diff.modified.length === 0 && diff.deleted.length === 0) {
    console.log('Everything up to date with Google Drive.');
    return;
  }

  // 1. Upload new local files
  for (const item of diff.added) {
    const dir = path.posix.dirname(item.localPath);
    const fileName = path.posix.basename(item.localPath);
    const driveDir = resolveDriveDir(dir, manifest);
    const drivePath = `${driveDir}/${fileName}`;
    const parentId = ensureDriveFolder(driveDir, manifest, flags.dryRun);

    if (flags.dryRun) {
      console.log(`[dry-run] upload "${item.localPath}" -> "${drivePath}"`);
      continue;
    }

    const abs = path.join(WORKSPACE_ROOT, item.localPath);
    const out = runGdrive(['mutate', 'upload', item.localPath, '--parent', parentId]);
    const match = out.match(/\(ID:\s*([A-Za-z0-9_-]+)\)/);
    if (!match) throw new Error(`Could not parse uploaded file ID: ${out}`);

    manifest.files[item.localPath] = {
      drivePath,
      fileId: match[1],
      parentId,
      size: item.size,
      sha256: sha256File(abs),
      syncedAt: new Date().toISOString(),
    };
    saveManifest(manifest);
    console.log(`[upload] ${item.localPath} -> ${match[1]}`);
  }

  // 2. Update modified local files in-place
  for (const item of diff.modified) {
    if (flags.dryRun) {
      console.log(`[dry-run] update "${item.localPath}" (ID: ${item.fileId})`);
      continue;
    }
    runGdrive(['mutate', 'update', item.fileId, item.localPath]);
    manifest.files[item.localPath].size = item.newSize;
    manifest.files[item.localPath].sha256 = item.newSha256;
    manifest.files[item.localPath].syncedAt = new Date().toISOString();
    saveManifest(manifest);
    console.log(`[update] ${item.localPath} (ID: ${item.fileId})`);
  }

  // 3. Handle local deletions safely
  if (diff.deleted.length > 0) {
    if (!flags.delete) {
      console.log(
        `\n[skip] ${diff.deleted.length} file(s) deleted locally were NOT trashed in Drive (pass --delete to trash them):`
      );
      diff.deleted.forEach((d) => console.log(`  - ${d.localPath} (ID: ${d.fileId})`));
    } else {
      for (const item of diff.deleted) {
        if (flags.dryRun) {
          console.log(`[dry-run] trash "${item.drivePath}" (ID: ${item.fileId})`);
          continue;
        }
        runGdrive(['mutate', 'trash', item.fileId]);
        delete manifest.files[item.localPath];
        saveManifest(manifest);
        console.log(`[trash] ${item.drivePath} (ID: ${item.fileId})`);
      }
    }
  }
}

function cmdPull(flags) {
  const manifest = loadManifest();
  if (!manifest.rootFolderId) {
    throw new Error('manifest.json has no rootFolderId.');
  }

  const localDiff = computeLocalDiff(manifest);
  const locallyModifiedSet = new Set(localDiff.modified.map((m) => m.localPath));
  const { remoteFolders, remoteFiles } = fetchRemoteTree(manifest.rootFolderId);

  // Merge any newly discovered remote folder IDs into manifest
  let foldersUpdated = false;
  for (const [dPath, fId] of Object.entries(remoteFolders)) {
    if (manifest.folders[dPath] !== fId) {
      manifest.folders[dPath] = fId;
      foldersUpdated = true;
    }
  }
  if (foldersUpdated && !flags.dryRun) saveManifest(manifest);

  const remoteDiff = computeRemoteDiff(manifest, remoteFiles);

  // Also restore any tracked files that are missing locally (e.g. fresh clone on a new machine!)
  const missingLocally = [];
  for (const item of localDiff.deleted) {
    if (remoteFiles[item.drivePath]) {
      missingLocally.push({
        drivePath: item.drivePath,
        localPath: item.localPath,
        ...remoteFiles[item.drivePath],
      });
    }
  }

  const toDownload = [...remoteDiff.remoteAdded, ...remoteDiff.remoteModified, ...missingLocally];
  if (toDownload.length === 0) {
    console.log('Local lecture notes are up to date with Google Drive.');
    return;
  }

  let conflicts = 0;
  for (const item of toDownload) {
    if (locallyModifiedSet.has(item.localPath) && !flags.force) {
      console.log(`[CONFLICT] "${item.localPath}" modified both locally and on Drive. Skipping (use --force to overwrite).`);
      conflicts++;
      continue;
    }

    if (flags.dryRun) {
      console.log(`[dry-run] download "${item.drivePath}" -> "${item.localPath}"`);
      continue;
    }

    const absOut = path.join(WORKSPACE_ROOT, item.localPath);
    fs.mkdirSync(path.dirname(absOut), { recursive: true });
    runGdrive(['readonly', 'download', item.id, '--out', item.localPath]);

    const stat = fs.statSync(absOut);
    manifest.files[item.localPath] = {
      drivePath: item.drivePath,
      fileId: item.id,
      parentId: item.parentId,
      size: stat.size,
      sha256: sha256File(absOut),
      remoteModifiedTime: item.modifiedTime,
      syncedAt: new Date().toISOString(),
    };
    saveManifest(manifest);
    console.log(`[download] ${item.drivePath} -> ${item.localPath}`);
  }

  if (conflicts > 0) {
    process.exitCode = 2;
  }
}

function cmdSync(flags) {
  console.log('--- Phase 1: Pull remote changes ---');
  cmdPull(flags);
  if (process.exitCode === 2) {
    console.log('Halting before push due to pull conflicts.');
    return;
  }
  console.log('--- Phase 2: Push local changes ---');
  cmdPush(flags);
}

function cmdSeed(flags) {
  if (!flags.folderMap || !flags.uploadState || !flags.rootId) {
    throw new Error('Usage: sync.js seed --folder-map <path> --upload-state <path> --root-id <id>');
  }
  const rawFolders = JSON.parse(fs.readFileSync(flags.folderMap, 'utf8').replace(/^\uFEFF/, ''));
  const rawUploads = JSON.parse(fs.readFileSync(flags.uploadState, 'utf8').replace(/^\uFEFF/, ''));

  const manifest = loadManifest();
  manifest.rootFolderId = flags.rootId;
  manifest.folders = {};
  for (const [k, v] of Object.entries(rawFolders)) {
    if (k === '_root' || !k) continue;
    manifest.folders[normPosix(k)] = v;
  }

  manifest.dirAliases = {
    'Y1S1/CCA101': 'Y1S1/CCA101 Principle of Programming',
    'Y1S1/CCA102': 'Y1S1/CCA102 Computer Organisation',
    'Y1S1/CKC111': 'Y1S1/CKC111 Discrete Structures',
    'Y1S2/AKW103': 'Y1S2/AKW103 Introduction to Management',
    'Y1S2/CCA103': 'Y1S2/CCA103 System Analysis and Design',
    'Y1S2/CKC112': 'Y1S2/CKC112 Object Oriented Programming',
    'Y1S2/CKS121': 'Y1S2/CKS121 Software Requirements',
  };

  manifest.files = {};
  for (const [localRel, fileId] of Object.entries(rawUploads)) {
    const norm = normPosix(localRel);
    const abs = path.join(WORKSPACE_ROOT, norm);
    if (!fs.existsSync(abs)) {
      console.warn(`[warn] Local file missing while seeding: ${norm}`);
      continue;
    }
    const dir = path.posix.dirname(norm);
    const name = path.posix.basename(norm);
    const driveDir = resolveDriveDir(dir, manifest);
    const stat = fs.statSync(abs);
    manifest.files[norm] = {
      drivePath: `${driveDir}/${name}`,
      fileId,
      parentId: manifest.folders[driveDir] || null,
      size: stat.size,
      sha256: sha256File(abs),
      syncedAt: new Date().toISOString(),
    };
  }

  saveManifest(manifest);
  console.log(`Seeded manifest.json with ${Object.keys(manifest.folders).length} folders and ${Object.keys(manifest.files).length} files.`);
}

// ---------------------------------------------------------------------------
// CLI Arg Parsing
// ---------------------------------------------------------------------------

function parseArgs(argv) {
  const cmd = argv[2];
  const flags = {};
  for (let i = 3; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') flags.dryRun = true;
    else if (a === '--delete') flags.delete = true;
    else if (a === '--force') flags.force = true;
    else if (a === '--remote') flags.remote = true;
    else if (a === '--json') flags.json = true;
    else if (a === '--folder-map') flags.folderMap = argv[++i];
    else if (a === '--upload-state') flags.uploadState = argv[++i];
    else if (a === '--root-id') flags.rootId = argv[++i];
  }
  return { cmd, flags };
}

try {
  const { cmd, flags } = parseArgs(process.argv);
  if (cmd === 'status') cmdStatus(flags);
  else if (cmd === 'push') cmdPush(flags);
  else if (cmd === 'pull') cmdPull(flags);
  else if (cmd === 'sync') cmdSync(flags);
  else if (cmd === 'seed') cmdSeed(flags);
  else {
    console.log('Usage: node sync.js <status|push|pull|sync> [--remote] [--dry-run] [--delete] [--force] [--json]');
    process.exit(1);
  }
} catch (err) {
  console.error(err.message || err);
  process.exit(1);
}
