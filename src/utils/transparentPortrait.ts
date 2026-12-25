import { STUDENT_PHOTO_URL } from '../types/science';

let cachedFullCutoutUrl: string | null = null;
let cachedFullCutoutPromise: Promise<string> | null = null;

/**
 * Loads the white-studio portrait and runs a border-connected flood-fill
 * to convert ONLY outer background white pixels to real alpha transparency,
 * keeping Abdulaziz's crisp white dishdasha 100% opaque.
 */
function buildTransparentCanvas(img: HTMLImageElement, cropUpperBody: boolean): HTMLCanvasElement {
  const natW = img.naturalWidth;
  const natH = img.naturalHeight;

  let sx = 0;
  let sy = 0;
  let sw = natW;
  let sh = natH;

  if (cropUpperBody) {
    // Frame from just above the mussar down to the waist/khanjar
    const side = Math.min(natW * 0.72, natH * 0.52);
    sx = (natW - side) / 2;
    sy = natH * 0.08;
    sw = side;
    sh = side;
  }

  const targetH = cropUpperBody ? 420 : 900;
  const targetW = Math.round((sw / sh) * targetH);

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return canvas;

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);

  const imageData = ctx.getImageData(0, 0, targetW, targetH);
  const data = imageData.data;
  const total = targetW * targetH;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);

  // Tight threshold so bright white studio background is removed
  // while lightly shaded dishdasha pixels remain completely opaque.
  const isPureBgPixel = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return r >= 244 && g >= 244 && b >= 244 && maxC - minC <= 14;
  };

  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const enqueue = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= targetW || y >= targetH) return;
    const idx = y * targetW + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isPureBgPixel(idx)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed flood-fill from all 4 edges
  for (let x = 0; x < targetW; x++) {
    enqueue(x, 0);
    enqueue(x, targetH - 1);
  }
  for (let y = 0; y < targetH; y++) {
    enqueue(0, y);
    enqueue(targetW - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % targetW;
    const y = (idx - x) / targetW;
    enqueue(x + 1, y);
    enqueue(x - 1, y);
    enqueue(x, y + 1);
    enqueue(x, y - 1);
  }

  // Zero alpha for connected background pixels and softly feather 1px edge halo
  for (let y = 0; y < targetH; y++) {
    for (let x = 0; x < targetW; x++) {
      const idx = y * targetW + x;
      const p = idx * 4;
      if (isBg[idx]) {
        data[p + 3] = 0;
        continue;
      }

      // Check 4-neighbor contact with removed background for soft anti-aliased edge
      const touchesBg =
        (x > 0 && isBg[idx - 1]) ||
        (x < targetW - 1 && isBg[idx + 1]) ||
        (y > 0 && isBg[idx - targetW]) ||
        (y < targetH - 1 && isBg[idx + targetW]);

      if (touchesBg) {
        const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
        if (lum >= 236) {
          data[p + 3] = Math.round(data[p + 3] * 0.25);
        } else if (lum >= 218) {
          data[p + 3] = Math.round(data[p + 3] * 0.65);
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

function loadStudioImage(): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('تعذر تحميل صورة عبدالعزيز الصالحي.'));
    img.src = STUDENT_PHOTO_URL;
  });
}

export function getTransparentPortraitUrl(): Promise<string> {
  if (cachedFullCutoutUrl) return Promise.resolve(cachedFullCutoutUrl);
  if (!cachedFullCutoutPromise) {
    cachedFullCutoutPromise = loadStudioImage()
      .then((img) => {
        const canvas = buildTransparentCanvas(img, false);
        const url = canvas.toDataURL('image/png');
        cachedFullCutoutUrl = url;
        return url;
      })
      .catch(() => STUDENT_PHOTO_URL);
  }
  return cachedFullCutoutPromise;
}

export async function renderTransparentCutoutCanvas(cropUpperBody = false): Promise<HTMLCanvasElement> {
  const img = await loadStudioImage();
  return buildTransparentCanvas(img, cropUpperBody);
}
