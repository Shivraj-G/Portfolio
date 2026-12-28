import { useEffect, useRef, useState } from 'react';
import 'sakura-js/dist/sakura.css';
import sakuraScriptUrl from 'sakura-js/dist/sakura.min.js?url';
import './SakuraRain.css';

interface SakuraColor {
  gradientColorStart: string;
  gradientColorEnd: string;
  gradientColorDegree: number;
}

interface SakuraOptions {
  className?: string;
  fallSpeed?: number;
  maxSize?: number;
  minSize?: number;
  delay?: number;
  colors?: SakuraColor[];
  lifeTime?: number;
  position?: 'auto' | 'fixed' | 'absolute';
  hideScrollbars?: boolean;
}

interface SakuraInstance {
  start: () => void;
  stop: (graceful?: boolean) => void;
}

type SakuraConstructor = new (selector: string, options?: SakuraOptions) => SakuraInstance;

declare global {
  interface Window {
    Sakura?: SakuraConstructor;
  }
}

export interface SakuraRainProps {
  enabled?: boolean;
}

let sakuraLoadPromise: Promise<SakuraConstructor> | null = null;

function loadSakuraScript(): Promise<SakuraConstructor> {
  if (window.Sakura) {
    return Promise.resolve(window.Sakura);
  }
  if (sakuraLoadPromise) {
    return sakuraLoadPromise;
  }

  sakuraLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = sakuraScriptUrl;
    script.async = true;
    script.onload = () => {
      if (window.Sakura) {
        resolve(window.Sakura);
      } else {
        reject(new Error('sakura-js loaded without exposing window.Sakura'));
      }
    };
    script.onerror = () => reject(new Error('Failed to load sakura-js script'));
    document.head.appendChild(script);
  });

  return sakuraLoadPromise;
}

const SAKURA_COLORS: SakuraColor[] = [
  {
    gradientColorStart: 'rgba(255, 196, 214, 0.84)',
    gradientColorEnd: 'rgba(255, 224, 234, 0.72)',
    gradientColorDegree: 120,
  },
  {
    gradientColorStart: 'rgba(247, 178, 201, 0.78)',
    gradientColorEnd: 'rgba(253, 215, 228, 0.68)',
    gradientColorDegree: 135,
  },
  {
    gradientColorStart: 'rgba(255, 234, 241, 0.86)',
    gradientColorEnd: 'rgba(255, 248, 250, 0.74)',
    gradientColorDegree: 110,
  },
];

export function SakuraRain({ enabled = true }: SakuraRainProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled || reducedMotion) return;

    const layerEl = layerRef.current;
    if (!layerEl) return;

    let cancelled = false;
    let instance: SakuraInstance | null = null;
    let isRunning = false;

    loadSakuraScript()
      .then((SakuraCtor) => {
        if (cancelled || !layerRef.current) return;

        // Clear stale animation id if React StrictMode remounted rapidly
        layerRef.current.setAttribute('data-sakura-anim-id', '');

        instance = new SakuraCtor('#sakura-rain-layer', {
          className: 'sakura',
          fallSpeed: 1.35,
          minSize: 9,
          maxSize: 15,
          delay: 420,
          colors: SAKURA_COLORS,
          lifeTime: 16000,
          position: 'fixed',
          hideScrollbars: false,
        });
        isRunning = true;

        if (document.hidden) {
          instance.stop(false);
          isRunning = false;
        }
      })
      .catch(() => {
        // Non-critical decorative effect; fail silently
      });

    const handleVisibility = () => {
      if (!instance) return;
      if (document.hidden) {
        if (isRunning) {
          instance.stop(false);
          isRunning = false;
        }
      } else if (!isRunning) {
        try {
          instance.start();
          isRunning = true;
        } catch {
          // Ignore if already active
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      if (instance) {
        instance.stop(false);
        instance = null;
      }
      isRunning = false;
    };
  }, [enabled, reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <div
      id="sakura-rain-layer"
      ref={layerRef}
      className="sakura-layer"
      aria-hidden="true"
    />
  );
}
