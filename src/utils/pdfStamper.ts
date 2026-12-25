import { PDFDocument } from 'pdf-lib';
import { ORIGINAL_PDF_URL, STUDENT_NAME } from '../types/science';
import { renderTransparentCutoutCanvas } from './transparentPortrait';

export type StampPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export type StampShape = 'cutout' | 'circle' | 'rounded';

export interface StampOptions {
  position: StampPosition;
  shape: StampShape;
  size: number;
  includeName?: boolean;
  onProgress?: (page: number, total: number) => void;
}

async function createStampPng(shape: StampShape, includeName: boolean): Promise<{
  bytes: Uint8Array;
  aspect: number;
}> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const isCutout = shape === 'cutout';
  const cutoutCanvas = await renderTransparentCutoutCanvas(!isCutout);

  const canvasW = 360;
  const portraitH = isCutout ? Math.round((cutoutCanvas.height / cutoutCanvas.width) * canvasW) : 340;
  const labelH = includeName ? 56 : 0;
  const canvasH = portraitH + labelH + 12;

  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('تعذر تجهيز الصورة.');

  ctx.clearRect(0, 0, canvasW, canvasH);

  if (isCutout) {
    // Pure transparent cutout with zero background box
    ctx.drawImage(cutoutCanvas, 0, 0, canvasW, portraitH);
  } else {
    const cx = canvasW / 2;
    const cy = portraitH / 2 + 4;
    const boxSize = Math.min(canvasW, portraitH) - 12;

    ctx.save();
    if (shape === 'circle') {
      ctx.beginPath();
      ctx.arc(cx, cy, boxSize / 2, 0, Math.PI * 2);
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#0F766E';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, boxSize / 2 - 4, 0, Math.PI * 2);
      ctx.clip();
    } else {
      const r = 42;
      const x0 = cx - boxSize / 2;
      const y0 = cy - boxSize / 2;
      drawRoundedRect(ctx, x0, y0, boxSize, boxSize, r);
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#0F766E';
      ctx.stroke();

      drawRoundedRect(ctx, x0 + 4, y0 + 4, boxSize - 8, boxSize - 8, r - 6);
      ctx.clip();
    }

    ctx.drawImage(
      cutoutCanvas,
      cx - boxSize / 2,
      cy - boxSize / 2,
      boxSize,
      boxSize
    );
    ctx.restore();
  }

  if (includeName) {
    // Render Arabic name on canvas so shaping & RTL ligatures are 100% accurate in the PDF
    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 32px "Cairo", "Tajawal", sans-serif';
    const textY = portraitH + labelH / 2 + 4;
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(255,255,255,0.96)';
    ctx.strokeText(STUDENT_NAME, canvasW / 2, textY);
    ctx.fillStyle = '#0F766E';
    ctx.fillText(STUDENT_NAME, canvasW / 2, textY);
    ctx.restore();
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('فشل حفظ الصورة.'))), 'image/png', 0.96);
  });

  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    aspect: canvasH / canvasW,
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function generateStampedPdf(options: StampOptions): Promise<Uint8Array> {
  const [pdfRes, stamp] = await Promise.all([
    fetch(ORIGINAL_PDF_URL),
    createStampPng(options.shape, options.includeName ?? true),
  ]);

  if (!pdfRes.ok) {
    throw new Error('تعذر تحميل ملف الملخص الأصلي.');
  }

  const pdfBytes = await pdfRes.arrayBuffer();
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const embeddedImg = await pdfDoc.embedPng(stamp.bytes);

  const pages = pdfDoc.getPages();
  const total = pages.length;
  const drawW = options.shape === 'cutout' ? options.size * 0.92 : options.size;
  const drawH = drawW * stamp.aspect;
  const marginX = 32;
  const marginY = 26;

  for (let i = 0; i < total; i++) {
    const page = pages[i];
    const { width, height } = page.getSize();

    let x = marginX;
    let y = height - drawH - marginY;

    if (options.position === 'top-right') {
      x = width - drawW - marginX;
      y = height - drawH - marginY;
    } else if (options.position === 'bottom-left') {
      x = marginX;
      y = marginY;
    } else if (options.position === 'bottom-right') {
      x = width - drawW - marginX;
      y = marginY;
    }

    page.drawImage(embeddedImg, {
      x,
      y,
      width: drawW,
      height: drawH,
    });

    options.onProgress?.(i + 1, total);
  }

  return pdfDoc.save();
}

export function triggerPdfDownload(
  bytes: Uint8Array,
  filename = 'ملخص_علوم_السابع_عبدالعزيز_الصالحي.pdf'
) {
  const safeCopy = new Uint8Array(bytes.length);
  safeCopy.set(bytes);
  const blob = new Blob([safeCopy], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
