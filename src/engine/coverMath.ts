import type { FocalPoint } from '../config/sections';

export interface CoverRect {
  drawX: number;
  drawY: number;
  drawW: number;
  drawH: number;
  scale: number;
}

/**
 * Computes object-fit: cover geometry for drawing a source frame (e.g. 1920x1080)
 * onto a viewport of size (viewW, viewH) with an arbitrary focal point (0..1).
 */
export function computeCoverRect(
  srcW: number,
  srcH: number,
  viewW: number,
  viewH: number,
  focal: FocalPoint
): CoverRect {
  const safeSrcW = Math.max(1, srcW);
  const safeSrcH = Math.max(1, srcH);
  const scale = Math.max(viewW / safeSrcW, viewH / safeSrcH);
  const drawW = safeSrcW * scale;
  const drawH = safeSrcH * scale;
  const overflowX = drawW - viewW;
  const overflowY = drawH - viewH;

  return {
    drawX: -overflowX * focal.x,
    drawY: -overflowY * focal.y,
    drawW,
    drawH,
    scale,
  };
}

export interface NormalizedRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface PixelRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Converts a frame-normalized rectangle (e.g. LAPTOP_SCREEN_RECT) into
 * CSS pixel coordinates aligned with the current cover-cropped canvas.
 */
export function mapFrameRectToViewport(
  cover: CoverRect,
  rect: NormalizedRect
): PixelRect {
  return {
    left: cover.drawX + rect.left * cover.drawW,
    top: cover.drawY + rect.top * cover.drawH,
    width: (rect.right - rect.left) * cover.drawW,
    height: (rect.bottom - rect.top) * cover.drawH,
  };
}
