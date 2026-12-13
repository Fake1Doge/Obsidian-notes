---
name: gdrive-lecture-sync
description: >-
  Git-like state-tracked sync between local git-ignored lecture notes (PDFs and
  course materials under Y*S* folders) and the "Lecture notes" folder in Google
  Drive. Use when the user asks to check lecture note sync status, push new or
  updated lecture slides to Google Drive, pull missing or updated lecture notes
  from Google Drive (e.g., on a new machine), or run a two-way sync.
---

# Google Drive Lecture Notes Sync

Synchronizes git-ignored raw lecture materials (`*.pdf`, `*.pptx`, `*.docx`, etc. inside `Y1S1/`, `Y1S2/`, `Y2S1/`, and future `Y*S*` semester folders) with the `Lecture notes` folder in Google Drive, tracking exact file state in a Git-tracked manifest like Git tracks working trees.

## How State Tracking Works

- **Manifest**: [manifest.json](./manifest.json) is stored inside `.agents/skills/gdrive-lecture-sync/` and **git-ignored** so Google Drive folder/file IDs stay strictly local to this machine.
- **What it remembers**:
  - `rootFolderId`: Google Drive ID of `Lecture notes`.
  - `folders`: Cached Drive folder IDs for every semester, subject, and nested subfolder (`Assignment 1`, `Tutorial`, `Extra`/`Extras`, etc.).
  - `dirAliases`: Maps short local folder names (`Y1S1/CCA101`) to full Drive subject names (`Y1S1/CCA101 Principle of Programming`). For new semesters/subjects, [sync.js](./scripts/sync.js) automatically resolves `<CODE>` folders to `<CODE> <Name>` whenever a matching `<CODE> <Name>.md` note exists in that semester folder.
  - `files`: Per-file `drivePath`, `fileId`, `parentId`, `size`, `sha256`, `remoteModifiedTime`, and `syncedAt`.
- **Change detection**:
  - **Local**: Compares `git -c core.quotePath=false ls-files --others --ignored --exclude-standard Y*S*` against `manifest.json` using SHA-256 hashes (detects Added `+`, Modified `M`, Deleted `-`).
  - **Remote**: Walks `rootFolderId` via `gdrive readonly ls --json` and compares against `manifest.json` (detects Remote Added `<+`, Remote Modified `<M`, Remote Deleted `<-`).

## Workflow

Always use [sync.js](./scripts/sync.js). It invokes bare `gdrive` with automatic exponential backoff on `RATE_LIMIT_EXCEEDED` / transient errors and updates `manifest.json` incrementally after every file so interrupted runs resume cleanly.

### 1. Check Status First

```bash
# Fast offline check (local files vs. manifest.json)
node .agents/skills/gdrive-lecture-sync/scripts/sync.js status

# Full 3-way check (local vs. manifest vs. live Google Drive)
node .agents/skills/gdrive-lecture-sync/scripts/sync.js status --remote
```

### 2. Push Local Changes to Google Drive

Preview first, then push:

```bash
node .agents/skills/gdrive-lecture-sync/scripts/sync.js push --dry-run
node .agents/skills/gdrive-lecture-sync/scripts/sync.js push
```

- Creates any new semester/subject/nested Drive folders automatically.
- Uploads newly added local files (`gdrive mutate upload`).
- Updates modified local files in-place (`gdrive mutate update`), preserving their Drive ID and URL.
- **Safe deletion**: Files deleted locally are **not** trashed on Drive by default. Only pass `--delete` after the user explicitly confirms trashing them on Drive.

### 3. Pull Changes from Google Drive

Use on a second machine (to hydrate git-ignored lecture PDFs) or when files were added/updated directly in Google Drive:

```bash
node .agents/skills/gdrive-lecture-sync/scripts/sync.js pull --dry-run
node .agents/skills/gdrive-lecture-sync/scripts/sync.js pull
```

- Downloads remote-only files and restores tracked files missing locally.
- Maps Drive paths back to local folder paths via `dirAliases`.
- **Conflict protection**: Never overwrites a file modified both locally and on Drive (exits with code `2` and reports `[CONFLICT]`). Only pass `--force` if the user explicitly asks to overwrite local edits with the Drive version.

### 4. Bidirectional Sync

```bash
node .agents/skills/gdrive-lecture-sync/scripts/sync.js sync --dry-run
node .agents/skills/gdrive-lecture-sync/scripts/sync.js sync
```

Runs `pull` first, halts if any conflicts exist, then runs `push`.

## Guardrails & Permissions

1. **Drive Auth & Permissions**: Follow the `gdrive` skill rules. If `sync.js` exits with a `violates the current security policy` message naming a grant (e.g., `gdrive.create({"id":"*"})`, `gdrive.write({"id":"*"})`, or `gdrive.delete({"id":"*"})`), call `ask_custom_permission` with `"id":"*"` first, then retry the command.
2. **Never Run Git Write Commands**: Do not run `git add`, `git commit`, or `git push`; the Obsidian Git plugin handles repository commits automatically, and `manifest.json` is git-ignored.
3. **Destructive Flags Require Confirmation**: Never run `push --delete` or `pull --force` without explicit user approval.
4. **Verify After Sync**: Run `node .agents/skills/gdrive-lecture-sync/scripts/sync.js status` after any `push`, `pull`, or `sync` to confirm the local working tree is clean against `manifest.json`.
