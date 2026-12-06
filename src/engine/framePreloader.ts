export interface LoadedFrame {
  index: number; // 1-based frame number (1..43)
  source: ImageBitmap | HTMLImageElement;
  width: number;
  height: number;
}

const rawFrameModules = import.meta.glob<string>(
  '../../assets/frames/*.{png,jpg,jpeg,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

function parseFrameNumber(filePath: string): number {
  const filename = filePath.split('/').pop() ?? '';
  const match = filename.match(/(\d+)\.(?:png|jpe?g|webp)$/i);
  return match ? Number.parseInt(match[1], 10) : Number.POSITIVE_INFINITY;
}

/** Numerically ordered frame URLs (1.jpg .. 43.jpg) */
export const ORDERED_FRAME_URLS: { frameNumber: number; url: string }[] = Object.entries(
  rawFrameModules
)
  .map(([path, url]) => ({
    frameNumber: parseFrameNumber(path),
    url,
  }))
  .filter((entry) => Number.isFinite(entry.frameNumber))
  .sort((a, b) => a.frameNumber - b.frameNumber);

async function decodeFrame(url: string, frameNumber: number): Promise<LoadedFrame> {
  if (typeof createImageBitmap === 'function') {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} fetching frame ${frameNumber}`);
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
 * Preloads all frames up front in limited concurrent batches to keep memory/main-thread
 * smooth, reporting progress (0..1) after each decoded frame.
 */
export async function preloadAllFrames(
  onProgress: (fraction: number, loaded: number, total: number) => void
): Promise<LoadedFrame[]> {
  const total = ORDERED_FRAME_URLS.length;
  if (total === 0) {
    throw new Error('No frames found in ./assets/frames');
  }

  const results = new Array<LoadedFrame>(total);
  let loadedCount = 0;
  const concurrency = 12;
  let cursor = 0;

  async function worker() {
    while (cursor < total) {
      const slot = cursor++;
      const { frameNumber, url } = ORDERED_FRAME_URLS[slot];
      const frame = await decodeFrame(url, frameNumber);
      results[slot] = frame;
      loadedCount += 1;
      onProgress(loadedCount / total, loadedCount, total);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, total) }, () => worker());
  await Promise.all(workers);

  return results;
}
