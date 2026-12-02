const fs = require('fs');
const path = require('path');
const os = require('os');
const { PDFDocument, PDFDict, PDFName } = require('pdf-lib');

// Safely decode URI-encoded pdf2json text runs
function safeDecode(str) {
    if (!str) return '';
    try {
        return decodeURIComponent(str);
    } catch (_) {
        return str;
    }
}

// Group pdf2json text items into reading-order lines
function formatPageTexts(page) {
    if (!page || !page.Texts || page.Texts.length === 0) {
        return '';
    }

    const lines = {};
    page.Texts.forEach(t => {
        const y = Math.round(t.y * 2) / 2;
        lines[y] = lines[y] || [];
        lines[y].push(t);
    });

    const sortedY = Object.keys(lines).sort((a, b) => parseFloat(a) - parseFloat(b));
    return sortedY.map(y => {
        lines[y].sort((a, b) => a.x - b.x);
        return lines[y].map(t => (t.R || []).map(r => safeDecode(r.T)).join('')).join(' ').trim();
    }).filter(line => line.length > 0).join('\n');
}

// Recursively check whether a PDF Resources dictionary contains an /Image XObject
function resourcesHaveImage(pdfDoc, resourcesObj, visited = new Set(), depth = 0) {
    if (!resourcesObj || depth > 3) return false;
    const resources = pdfDoc.context.lookupMaybe(resourcesObj, PDFDict);
    if (!resources) return false;

    const xObjectRef = resources.get(PDFName.of('XObject'));
    if (!xObjectRef) return false;

    const xObjects = pdfDoc.context.lookupMaybe(xObjectRef, PDFDict);
    if (!xObjects) return false;

    for (const [, value] of xObjects.entries()) {
        if (visited.has(value)) continue;
        visited.add(value);

        const xObj = pdfDoc.context.lookup(value);
        const dict = xObj && xObj.dict ? xObj.dict : (xObj instanceof PDFDict ? xObj : null);
        if (!dict) continue;

        const subtype = dict.get(PDFName.of('Subtype'));
        if (subtype === PDFName.of('Image')) {
            return true;
        }
        if (subtype === PDFName.of('Form')) {
            const nestedRes = dict.get(PDFName.of('Resources'));
            if (nestedRes && resourcesHaveImage(pdfDoc, nestedRes, visited, depth + 1)) {
                return true;
            }
        }
    }
    return false;
}

// Inspect every PDF page for embedded raster images (/XObject /Image)
async function detectPdfPageImages(inputFile) {
    const bytes = fs.readFileSync(inputFile);
    const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
    const pages = pdfDoc.getPages();
    const imagePages = new Set();

    pages.forEach((page, idx) => {
        const res = page.node.Resources();
        if (res && resourcesHaveImage(pdfDoc, res)) {
            imagePages.add(idx + 1);
        }
    });

    return { pageCount: pages.length, imagePages };
}

const DIAGRAM_KEYWORDS = /\b(architecture|diagram|overview|pipeline|model|workflow|hierarchy|schema|matrix|uml|flowchart|lifecycle|memory\s+layout|entity|class\s+diagram|erd|use\s+case|state\s+machine|data\s+flow|sequence\s+diagram)\b/i;

// Extract PDF page-by-page using pdf2json + pdf-lib image metadata
function extractPdfSlideBySlide(inputFile, imagePages = new Set()) {
    return new Promise((resolve, reject) => {
        const PDFParser = require('pdf2json');
        const pdfParser = new PDFParser(null, 1);

        pdfParser.on('pdfParser_dataError', errData => {
            reject(errData.parserError || errData);
        });

        pdfParser.on('pdfParser_dataReady', pdfData => {
            const pages = pdfData.Pages || [];
            const totalPages = pages.length;
            const visualPages = [];
            const hybridPages = [];
            const sections = [];
            let totalChars = 0;

            pages.forEach((page, idx) => {
                const slideNum = idx + 1;
                const pageText = formatPageTexts(page);
                const charCount = pageText.length;
                totalChars += charCount;

                const fillsCount = page.Fills ? page.Fills.length : 0;
                const linesCount = (page.Lines ? page.Lines.length : 0)
                    + (page.HLines ? page.HLines.length : 0)
                    + (page.VLines ? page.VLines.length : 0);
                const hasVectorDrawings = (fillsCount + linesCount) >= 4;
                const hasDiagramKeywords = DIAGRAM_KEYWORDS.test(pageText);
                const hasEmbeddedImage = imagePages.has(slideNum);

                let slideBlock = `\n---\n### 📄 Slide ${slideNum}\n\n`;

                if (charCount < 40) {
                    visualPages.push(slideNum);
                    slideBlock += `> [!warning] Visual / Low-Text Slide (Density: ${charCount} chars)\n> Contains visual diagram, table, or scanned illustration. Inspect page ${slideNum} via \`read_file\` (extract flagged pages with \`split_pdf.js --pages ...\`) to transcribe diagrams to Mermaid or math to LaTeX.\n\n`;
                } else if (hasEmbeddedImage || hasVectorDrawings || hasDiagramKeywords) {
                    hybridPages.push(slideNum);
                    const reasons = [];
                    if (hasEmbeddedImage) reasons.push('Embedded raster image');
                    if (hasVectorDrawings) reasons.push('Vector drawings');
                    if (hasDiagramKeywords) reasons.push('Diagram/Model keywords');
                    slideBlock += `> [!note] Hybrid Visual Slide (${reasons.join(', ')})\n> Contains visual elements alongside text. Inspect page ${slideNum} via \`read_file\` and transcribe diagram components into Mermaid.\n\n`;
                }

                if (pageText.length > 0) {
                    slideBlock += pageText + '\n';
                }

                sections.push(slideBlock);
            });

            const baseName = path.basename(inputFile);
            let header = `# Course Material: ${baseName}\n\n`;
            header += `> [!info] Document Metadata & Slide Audit\n`;
            header += `> - **Source File**: \`${baseName}\`\n`;
            header += `> - **Total Slides / Pages**: ${totalPages}\n`;
            header += `> - **Visual / Low-Text Slides Flagged**: ${visualPages.length > 0 ? visualPages.join(', ') : 'None'}\n`;
            header += `> - **Hybrid (Text + Visual) Slides Flagged**: ${hybridPages.length > 0 ? hybridPages.join(', ') : 'None'}\n`;
            header += `> - **Detail Preservation Mandate**: All ${totalPages} slides must be fully transcribed with no omitted code, formulas, or examples.\n\n`;

            if (totalPages > 45) {
                header += `> [!tip] Large Document Recommended Action\n> This document contains ${totalPages} pages (> 45). Split into 20-page chunks before processing:\n> \`node .agents/skills/pdf-extractor/scripts/split_pdf.js "${inputFile}" --chunk 20 -o "<scratch-dir>"\`\n\n`;
            }

            header += `---\n\n`;
            resolve({
                totalPages,
                totalChars,
                visualPages,
                hybridPages,
                markdown: header + sections.join('')
            });
        });

        pdfParser.loadPDF(inputFile);
    });
}

// Pre-flight inspection of PDF or Office document
async function analyzeDocument(inputFile) {
    console.log(`\n========================================`);
    console.log(`📋 Pre-Flight Document Analysis: ${path.basename(inputFile)}`);
    console.log(`========================================`);

    const stats = fs.statSync(inputFile);
    console.log(`File Size: ${(stats.size / 1024 / 1024).toFixed(2)} MB (${stats.size.toLocaleString()} bytes)`);

    const ext = path.extname(inputFile).toLowerCase();
    if (ext !== '.pdf') {
        console.log(`Document Type: ${ext.toUpperCase()}`);
        try {
            const anydoc = await import('@firecrawl/anydoc');
            const md = await anydoc.toMarkdown(inputFile);
            const approxSlides = md ? md.split(/\r?\n---\r?\n/).length : 0;
            console.log(`Extracted Text Preview Length: ${(md || '').length.toLocaleString()} chars${approxSlides > 1 ? ` (~${approxSlides} sections/slides)` : ''}`);
        } catch (err) {
            console.log(`AnyDoc Inspection Note: ${err.message}`);
        }
        console.log(`Recommended Mode: AnyDoc Engine (--mode anydoc)`);
        console.log(`========================================\n`);
        return;
    }

    const { pageCount, imagePages } = await detectPdfPageImages(inputFile);
    const result = await extractPdfSlideBySlide(inputFile, imagePages);

    const visualCount = result.visualPages.length;
    const hybridCount = result.hybridPages.length;
    const textPercent = pageCount > 0 ? (((pageCount - visualCount) / pageCount) * 100).toFixed(1) : '0.0';
    const flaggedAll = Array.from(new Set([...result.visualPages, ...result.hybridPages])).sort((a, b) => a - b);

    console.log(`Total Pages / Slides: ${pageCount}`);
    console.log(`Text-Searchable Slides: ${pageCount - visualCount} / ${pageCount} (${textPercent}%)`);
    console.log(`Pages with Embedded Images: ${imagePages.size}`);
    console.log(`Visual/Diagram-Only Slides: ${visualCount}${visualCount > 0 ? ` (Slides: ${result.visualPages.slice(0, 12).join(', ')}${visualCount > 12 ? '...' : ''})` : ''}`);
    console.log(`Hybrid (Text + Visual) Slides: ${hybridCount}${hybridCount > 0 ? ` (Slides: ${result.hybridPages.slice(0, 12).join(', ')}${hybridCount > 12 ? '...' : ''})` : ''}`);

    console.log(`\n--- Recommendations for Maximum Detail Preservation ---`);
    if (pageCount > 45) {
        console.log(`⚠️  Large PDF (${pageCount} pages > 45):`);
        console.log(`   node .agents/skills/pdf-extractor/scripts/split_pdf.js "${inputFile}" --chunk 20 -o "<scratch-dir>"`);
    } else {
        console.log(`✅ Page count within optimal bounds (${pageCount} <= 45).`);
    }

    if (flaggedAll.length > 0) {
        console.log(`🔍 Flagged Visual/Hybrid Slides (${flaggedAll.length}): extract only these pages for read_file inspection:`);
        console.log(`   node .agents/skills/pdf-extractor/scripts/split_pdf.js "${inputFile}" --pages ${flaggedAll.join(',')} -o "<scratch-dir>"`);
    }

    console.log(`💡 Extraction Command:`);
    console.log(`   node .agents/skills/pdf-extractor/scripts/extract_document.js "${inputFile}" -o "<scratch-dir>/${path.basename(inputFile, ext)}_extracted.md"`);
    console.log(`========================================\n`);
}

async function extractDocument() {
    const args = process.argv.slice(2);
    if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
        console.log('Usage: node extract_document.js <input_file> [options]');
        console.log('Options:');
        console.log('  -a, --analyze               Quick pre-flight analysis (pages, images, diagrams, recommendations)');
        console.log('  -o, --out <path>            Specify output Markdown file path');
        console.log('  --mode <auto|text|anydoc>   Extraction mode (default: auto)');
        console.log('Supported formats: PDF, DOCX, PPTX, XLSX, EPUB, RTF, CSV, ODT, ODP, ODS');
        process.exit(args.length === 0 ? 1 : 0);
    }

    const inputFile = path.resolve(args[0]);
    if (!fs.existsSync(inputFile)) {
        console.error(`Error: File not found: ${inputFile}`);
        process.exit(1);
    }

    if (args.includes('-a') || args.includes('--analyze')) {
        await analyzeDocument(inputFile);
        process.exit(0);
    }

    let outputFile = null;
    const oIndex = args.indexOf('-o') !== -1 ? args.indexOf('-o') : args.indexOf('--out');
    if (oIndex !== -1) {
        if (!args[oIndex + 1] || args[oIndex + 1].startsWith('-')) {
            console.error(`Error: Missing output path after ${args[oIndex]}.`);
            process.exit(1);
        }
        outputFile = path.resolve(args[oIndex + 1]);
    } else {
        const fileStem = path.basename(inputFile, path.extname(inputFile));
        outputFile = path.join(os.tmpdir(), `${fileStem}_extracted_${Date.now()}.md`);
    }

    const outDir = path.dirname(outputFile);
    if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
    }

    let mode = 'auto';
    const mIndex = args.indexOf('--mode');
    if (mIndex !== -1 && args[mIndex + 1]) {
        mode = args[mIndex + 1].toLowerCase();
        if (!['auto', 'text', 'anydoc'].includes(mode)) {
            console.error(`Error: Invalid mode "${mode}". Choose auto, text, or anydoc.`);
            process.exit(1);
        }
    }

    const ext = path.extname(inputFile).toLowerCase();
    let finalMarkdown = '';

    console.log(`[Extractor] Processing: ${path.basename(inputFile)} (Mode: ${mode})`);

    if (ext === '.pdf') {
        if (mode === 'anydoc') {
            const anydoc = await import('@firecrawl/anydoc');
            console.log(`[AnyDoc] Converting to structured Markdown...`);
            finalMarkdown = await anydoc.toMarkdown(inputFile);
            console.log(`[AnyDoc] Extracted ${finalMarkdown.length} characters.`);
        } else {
            const { imagePages } = await detectPdfPageImages(inputFile);
            const slideResult = await extractPdfSlideBySlide(inputFile, imagePages);

            const avgCharsPerPage = slideResult.totalPages > 0
                ? slideResult.totalChars / slideResult.totalPages
                : 0;
            const mostlyEmpty = slideResult.totalChars < 200
                || (avgCharsPerPage < 30 && slideResult.visualPages.length >= slideResult.totalPages * 0.7);

            // In auto mode, only invoke AnyDoc as a fallback when pdf2json text is sparse (prevents 2x token duplication)
            if (mode === 'auto' && mostlyEmpty) {
                try {
                    const anydoc = await import('@firecrawl/anydoc');
                    console.log(`[Auto] Sparse pdf2json text detected (${slideResult.totalChars} chars); trying AnyDoc fallback...`);
                    const anydocMd = await anydoc.toMarkdown(inputFile);
                    if (anydocMd && anydocMd.trim().length > slideResult.totalChars) {
                        finalMarkdown = slideResult.markdown + `\n\n---\n\n## 📑 AnyDoc Fallback Extraction\n\n` + anydocMd;
                    } else {
                        finalMarkdown = slideResult.markdown;
                    }
                } catch (anyErr) {
                    console.log(`[AnyDoc] Note: ${anyErr.message}`);
                    finalMarkdown = slideResult.markdown;
                }
            } else {
                finalMarkdown = slideResult.markdown;
            }

            console.log(`[PDF] Extracted ${slideResult.totalPages} slides (${slideResult.visualPages.length} visual, ${slideResult.hybridPages.length} hybrid, ${imagePages.size} with images), ${finalMarkdown.length} chars.`);
        }
    } else {
        console.log(`[AnyDoc] Parsing document ${ext}...`);
        const anydoc = await import('@firecrawl/anydoc');
        let rawExtracted = await anydoc.toMarkdown(inputFile);

        if (ext === '.pptx' && /\r?\n---\r?\n/.test(rawExtracted)) {
            const rawSections = rawExtracted.split(/\r?\n---\r?\n/);
            if (rawSections.length > 1) {
                let slideIndex = 1;
                rawExtracted = rawSections.map(sec => `\n---\n### 📄 Slide ${slideIndex++}\n\n${sec.trim()}`).join('\n\n');
            }
        }

        const baseName = path.basename(inputFile);
        let header = `# Course Material: ${baseName}\n\n`;
        header += `> [!info] Document Metadata\n`;
        header += `> - **Source File**: \`${baseName}\`\n`;
        header += `> - **Format**: \`${ext.toUpperCase()}\`\n`;
        header += `> - **Detail Preservation Mandate**: All content must be fully transcribed with no omitted code, formulas, or examples.\n\n---\n\n`;
        finalMarkdown = header + rawExtracted;
        console.log(`[AnyDoc] Extracted ${finalMarkdown.length} characters.`);
    }

    fs.writeFileSync(outputFile, finalMarkdown, 'utf8');
    console.log(`[Success] Saved extracted content to: ${outputFile}`);
}

extractDocument().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
});
