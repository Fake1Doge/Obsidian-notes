const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');
const os = require('os');

// Parse comma-separated page numbers and ranges like "1,4,7-10,15" into sorted unique 1-indexed integers
function parsePageSpec(spec, maxPages) {
    const pages = new Set();
    const parts = spec.split(',').map(s => s.trim()).filter(Boolean);
    for (const part of parts) {
        if (/^\d+-\d+$/.test(part)) {
            const [a, b] = part.split('-').map(n => parseInt(n, 10));
            const start = Math.min(a, b);
            const end = Math.max(a, b);
            for (let p = start; p <= end; p++) {
                if (p >= 1 && p <= maxPages) pages.add(p);
            }
        } else if (/^\d+$/.test(part)) {
            const p = parseInt(part, 10);
            if (p >= 1 && p <= maxPages) pages.add(p);
        } else {
            throw new Error(`Invalid page specifier: "${part}". Use numbers or ranges like "3,7,10-12".`);
        }
    }
    return Array.from(pages).sort((a, b) => a - b);
}

function printUsage() {
    console.log('Usage:');
    console.log('  node split_pdf.js <input_pdf> <start_page> <end_page> [-o <output_dir>]  (Extract page range)');
    console.log('  node split_pdf.js <input_pdf> --chunk <size> [-o <output_dir>]           (Split into chunks of size)');
    console.log('  node split_pdf.js <input_pdf> --pages <list> [-o <output_dir>]           (Extract specific pages, e.g. 2,5,9-11)');
    console.log('  node split_pdf.js <input_pdf> [-o <output_dir>]                          (Default: 20-page chunks)');
}

async function splitPdf() {
    const rawArgs = process.argv.slice(2);
    if (rawArgs.length === 0 || rawArgs.includes('-h') || rawArgs.includes('--help')) {
        printUsage();
        process.exit(rawArgs.length === 0 ? 1 : 0);
    }

    // Parse -o / --out first
    let outputDir = null;
    const args = [];
    for (let i = 0; i < rawArgs.length; i++) {
        const arg = rawArgs[i];
        if (arg === '-o' || arg === '--out') {
            const val = rawArgs[i + 1];
            if (!val || val.startsWith('-')) {
                console.error(`Error: Missing directory path after ${arg}.`);
                process.exit(1);
            }
            outputDir = path.resolve(val);
            i++;
        } else {
            args.push(arg);
        }
    }

    const inputFile = args[0];
    if (!inputFile || !fs.existsSync(inputFile)) {
        console.error(`Error: File not found: ${inputFile || '(none)'}`);
        process.exit(1);
    }

    const originalPdfBytes = fs.readFileSync(inputFile);
    const pdfDoc = await PDFDocument.load(originalPdfBytes);
    const numberOfPages = pdfDoc.getPages().length;
    const baseName = path.basename(inputFile, path.extname(inputFile));

    if (!outputDir) {
        outputDir = path.join(os.tmpdir(), `${baseName}_chunks_${Date.now()}`);
    }
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    console.log(`[split_pdf] Target PDF: ${path.basename(inputFile)} (${numberOfPages} pages total)`);
    console.log(`[split_pdf] Destination: ${outputDir}`);

    const flag = args[1];

    if (flag === '--pages' || flag === '-p') {
        const spec = args[2];
        if (!spec) {
            console.error('Error: Missing page list after --pages (e.g. --pages 2,5,9-11).');
            process.exit(1);
        }
        const selected = parsePageSpec(spec, numberOfPages);
        if (selected.length === 0) {
            console.error(`Error: No valid pages in range 1..${numberOfPages} matched "${spec}".`);
            process.exit(1);
        }

        const doc = await PDFDocument.create();
        const copiedPages = await doc.copyPages(pdfDoc, selected.map(p => p - 1));
        copiedPages.forEach(page => doc.addPage(page));

        const pdfBytes = await doc.save();
        const outputFile = path.join(outputDir, `${baseName}_visual_pages.pdf`);
        fs.writeFileSync(outputFile, pdfBytes);
        const mapping = selected.map((orig, idx) => `p.${idx + 1}->Slide ${orig}`).join(', ');
        console.log(`[split_pdf] Extracted ${selected.length} page(s) to: ${outputFile}`);
        console.log(`[split_pdf] Page map: ${mapping}`);
        return;
    }

    let chunkMode = false;
    let chunkSize = 20;
    let startPage = null;
    let endPage = null;

    if (flag === '--chunk' || flag === '-c') {
        chunkMode = true;
        chunkSize = parseInt(args[2], 10);
        if (isNaN(chunkSize) || chunkSize <= 0) {
            console.error('Error: Chunk size must be a positive integer.');
            process.exit(1);
        }
    } else if (args.length === 3 && /^\d+$/.test(args[1]) && /^\d+$/.test(args[2])) {
        startPage = parseInt(args[1], 10);
        endPage = parseInt(args[2], 10);
    } else if (args.length === 1) {
        chunkMode = true;
        chunkSize = 20;
    } else {
        console.error('Error: Invalid arguments.');
        printUsage();
        process.exit(1);
    }

    if (chunkMode) {
        console.log(`[split_pdf] Splitting into chunks of ${chunkSize} pages...`);
        let partNum = 1;
        for (let i = 0; i < numberOfPages; i += chunkSize) {
            const doc = await PDFDocument.create();
            const start = i;
            const end = Math.min(i + chunkSize - 1, numberOfPages - 1);

            const pagesToCopy = Array.from({ length: end - start + 1 }, (_, index) => index + start);
            const copiedPages = await doc.copyPages(pdfDoc, pagesToCopy);
            copiedPages.forEach(page => doc.addPage(page));

            const pdfBytes = await doc.save();
            const outputFile = path.join(outputDir, `${baseName}_part_${partNum}_pages_${start + 1}_to_${end + 1}.pdf`);
            fs.writeFileSync(outputFile, pdfBytes);
            console.log(`Saved part ${partNum} (Pages ${start + 1}-${end + 1}): ${outputFile}`);
            partNum++;
        }
        console.log(`[split_pdf] Chunk splitting complete (${partNum - 1} parts generated).`);
    } else {
        let start = Math.max(0, startPage - 1);
        let end = Math.min(numberOfPages - 1, endPage - 1);

        if (start > end) {
            console.error(`Error: start page (${startPage}) cannot be greater than end page (${endPage}) or total pages (${numberOfPages}).`);
            process.exit(1);
        }

        const doc = await PDFDocument.create();
        const pagesToCopy = Array.from({ length: end - start + 1 }, (_, i) => i + start);
        const copiedPages = await doc.copyPages(pdfDoc, pagesToCopy);
        copiedPages.forEach(page => doc.addPage(page));

        const pdfBytes = await doc.save();
        const outputFile = path.join(outputDir, `${baseName}_pages_${start + 1}_to_${end + 1}.pdf`);
        fs.writeFileSync(outputFile, pdfBytes);
        console.log(`[split_pdf] Extracted range saved to: ${outputFile}`);
    }
}

splitPdf().catch(err => {
    console.error('Fatal error:', err.message || err);
    process.exit(1);
});
