export interface LoadedFrame {
  index: number; // 1-based image number (1..4)
  source: ImageBitmap | HTMLImageElement;
  width: number;
  height: number;
}

const rawStaticModules = import.meta.glob<string>(
  ['../../assets/static/*.{png,jpg,jpeg,webp}', '!../../assets/static/img2.*'],
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

function parseAssetNumber(filePath: string): number {
  const filename = filePath.split('/').pop() ?? '';
  const match = filename.match(/(\d+)\.(?:png|jpe?g|webp)$/i);
  return match ? Number.parseInt(match[1], 10) : Number.POSITIVE_INFINITY;
}

/** Numerically ordered active static scene URLs (img1, img3, img4) */
export const ORDERED_FRAME_URLS: { frameNumber: number; url: string }[] = Object.entries(
  rawStaticModules
)
  .map(([path, url]) => ({
    frameNumber: parseAssetNumber(path),
    url,
  }))
  .filter((entry) => Number.isFinite(entry.frameNumber) && entry.frameNumber !== 2)
  .sort((a, b) => a.frameNumber - b.frameNumber);

async function decodeFrame(url: string, frameNumber: number): Promise<LoadedFrame> {
  if (typeof createImageBitmap === 'function') {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} fetching scene ${frameNumber}`);
      }
      const blob = await response.blob();
      const bitmap = await createImageBitmap(blob);
      return {
        index: frameNumber,
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
      };
    } catch {
      // Fallback to HTMLImageElement.decode below
    }
  }

  const img = new Image();
  img.decoding = 'async';
  img.src = url;
  await img.decode();
  return {
    index: frameNumber,
    source: img,
    width: img.naturalWidth,
    height: img.naturalHeight,
  };
}

/**
 * Preloads the active static scene images up front and reports progress (0..1).
 */
export async function preloadAllFrames(
  onProgress: (fraction: number, loaded: number, total: number) => void
): Promise<LoadedFrame[]> {
  const total = ORDERED_FRAME_URLS.length;
  if (total === 0) {
    throw new Error('No images found in ./assets/static');
  }

  let loadedCount = 0;
  const results = await Promise.all(
    ORDERED_FRAME_URLS.map(async ({ frameNumber, url }) => {
      const frame = await decodeFrame(url, frameNumber);
      loadedCount += 1;
      onProgress(loadedCount / total, loadedCount, total);
      return frame;
    })
  );

  return results;
}
