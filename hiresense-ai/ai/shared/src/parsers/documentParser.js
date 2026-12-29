import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import mammoth from 'mammoth';

const execFileAsync = promisify(execFile);

async function runNativeTesseract(imagePath) {
  try {
    const { stdout } = await execFileAsync('tesseract', [imagePath, 'stdout', '--psm', '6'], {
      timeout: 30000,
      maxBuffer: 10 * 1024 * 1024,
    });
    return (stdout || '').trim();
  } catch {
    return null;
  }
}

async function runOcrOnImageBuffer(buffer) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hiresense-ocr-'));
  const imgPath = path.join(tmpDir, 'page.png');
  try {
    await fs.writeFile(imgPath, buffer);
    const nativeText = await runNativeTesseract(imgPath);
    if (nativeText !== null && nativeText.length > 0) {
      return nativeText;
    }

    const { createWorker } = await import('tesseract.js');
    const worker = await createWorker('eng');
    try {
      const { data } = await worker.recognize(buffer);
      return (data?.text || '').trim();
    } finally {
      await worker.terminate();
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

async function runOcrOnPdfBuffer(buffer) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hiresense-pdfocr-'));
  const pdfPath = path.join(tmpDir, 'resume.pdf');
  const outPrefix = path.join(tmpDir, 'page');
  try {
    await fs.writeFile(pdfPath, buffer);
    await execFileAsync('pdftoppm', ['-png', '-r', '200', '-f', '1', '-l', '6', pdfPath, outPrefix], {
      timeout: 45000,
    });
    const files = (await fs.readdir(tmpDir))
      .filter((f) => f.startsWith('page-') && f.endsWith('.png'))
      .sort();

    const pageTexts = [];
    for (const file of files) {
      const pageBuf = await fs.readFile(path.join(tmpDir, file));
      const text = await runOcrOnImageBuffer(pageBuf);
      if (text) pageTexts.push(text);
    }
    return pageTexts.join('\n\n').trim();
  } catch {
    return '';
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

/**
 * Extracts text from PDF (with OCR fallback for scanned PDFs), DOCX/DOC, or Image (PNG/JPG/WEBP) via OCR.
 */
export async function extractDocumentWithMetadata(buffer, mimeType) {
  if (mimeType === 'application/pdf') {
    const { default: pdfParse } = await import('pdf-parse/lib/pdf-parse.js');
    const result = await pdfParse(buffer).catch(() => ({ text: '' }));
    const directText = (result?.text || '').trim();
    if (directText.length >= 40) {
      return { text: directText, extractionMethod: 'PDF_TEXT' };
    }
    const ocrText = await runOcrOnPdfBuffer(buffer);
    if (ocrText.length > 0) {
      return { text: ocrText, extractionMethod: 'PDF_OCR' };
    }
    return { text: directText, extractionMethod: 'PDF_TEXT' };
  }

  if (
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    mimeType === 'application/msword'
  ) {
    const result = await mammoth.extractRawText({ buffer });
    return { text: (result.value || '').trim(), extractionMethod: 'DOCX_TEXT' };
  }

  if (['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(mimeType)) {
    const ocrText = await runOcrOnImageBuffer(buffer);
    return { text: ocrText, extractionMethod: 'IMAGE_OCR' };
  }

  throw new Error(`Unsupported document mimeType: ${mimeType}`);
}

/**
 * Extracts plain text from PDF, DOCX, or Image buffer (with OCR).
 */
export async function extractDocumentText(buffer, mimeType) {
  const { text } = await extractDocumentWithMetadata(buffer, mimeType);
  return text;
}

/**
 * Splits resume text into overlapping semantic chunks for pgvector RAG indexing.
 */
export function chunkText(text, { chunkSize = 900, overlap = 150 } = {}) {
  const clean = String(text || '').replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!clean) return [];

  const chunks = [];
  let start = 0;
  let index = 0;

  while (start < clean.length) {
    const end = Math.min(start + chunkSize, clean.length);
    const slice = clean.slice(start, end).trim();
    if (slice) {
      chunks.push({ chunkIndex: index++, text: slice });
    }
    if (end >= clean.length) break;
    start = Math.max(0, end - overlap);
  }

  return chunks;
}
