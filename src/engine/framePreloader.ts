import img1BgUrl from '../../assets/static/img1bg.png';
import img2ProjectsUrl from '../../assets/static/img2projectslid.png';
import img4Url from '../../assets/static/img4.png';

export interface LoadedFrame {
  index: number; // 1-based scene number (1..3)
  source: ImageBitmap | HTMLImageElement;
  width: number;
  height: number;
}

/** Ordered active static scene URLs (img1bg, img2projectslid, img4) */
export const ORDERED_FRAME_URLS: { frameNumber: number; url: string }[] = [
  { frameNumber: 1, url: img1BgUrl },
  { frameNumber: 2, url: img2ProjectsUrl },
  { frameNumber: 3, url: img4Url },
];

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
