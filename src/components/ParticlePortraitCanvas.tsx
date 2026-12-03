import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface GlyphCell {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  char: string;
  alpha: number;
  phase: number;
}

const GLYPH_RAMP = ' .:-;=+*#';

export function ParticlePortraitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();

    const handleLoad = () => {
      if (cancelled) return;
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        imgRef.current = img;
        setImgLoaded(true);
      } else {
        imgRef.current = null;
        setImgLoaded(false);
      }
    };

    const handleError = () => {
      if (cancelled) return;
      imgRef.current = null;
      setImgLoaded(false);
    };

    img.onload = handleLoad;
    img.onerror = handleError;
    img.src = PROFILE.portraitPath;

    if (img.complete) {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        handleLoad();
      } else {
        handleError();
      }
    }

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let cells: GlyphCell[] = [];
    let fontSize = 8;
    const startTime = performance.now();

    const buildAbstractSilhouette = (w: number, h: number) => {
      const img = imgRef.current;
      if (!img || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0 || w <= 0 || h <= 0) {
        cells = [];
        return;
      }

      const aspect = img.naturalWidth / img.naturalHeight;
      if (!Number.isFinite(aspect) || aspect <= 0) {
        cells = [];
        return;
      }

      const rows = 54;
      const cols = Math.max(1, Math.round(rows * aspect));

      const maxW = w * 0.94;
      const maxH = h * 0.92;
      let targetW = maxW;
      let targetH = targetW / aspect;
      if (targetH > maxH) {
        targetH = maxH;
        targetW = targetH * aspect;
      }

      const cellW = targetW / cols;
      const cellH = targetH / rows;
      fontSize = Math.max(6.5, Math.min(9.5, cellH * 1.18));

      const offsetX = (w - targetW) * 0.5;
      const offsetY = (h - targetH) * 0.5;

      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      if (offscreen.width <= 0 || offscreen.height <= 0) {
        cells = [];
        return;
      }

      const octx = offscreen.getContext('2d');
      if (!octx) {
        cells = [];
        return;
      }

      octx.drawImage(img, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;

      const rawLum = new Float32Array(cols * rows);
      const fgMask = new Uint8Array(cols * rows);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = (r * cols + c) * 4;
          const R = data[idx];
          const G = data[idx + 1];
          const B = data[idx + 2];

          const maxChannel = Math.max(R, G, B);
          const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;

          // Pure black background cutout exclusion (ignores minor JPEG ringing <= 14)
          fgMask[r * cols + c] = maxChannel > 14 ? 1 : 0;
          rawLum[r * cols + c] = lum;
        }
      }

      // Two-pass foreground-only blur to dissolve literal facial features (eyes/smile)
      // into clean sculptural light-and-shadow planes like gazijarin.com
      const blurForeground = (src: Float32Array) => {
        const out = new Float32Array(cols * rows);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const centerIdx = r * cols + c;
            if (!fgMask[centerIdx]) continue;
            let sum = 0;
            let count = 0;
            for (let dr = -1; dr <= 1; dr++) {
              for (let dc = -1; dc <= 1; dc++) {
                const rr = r + dr;
                const cc = c + dc;
                if (rr >= 0 && rr < rows && cc >= 0 && cc < cols && fgMask[rr * cols + cc]) {
                  sum += src[rr * cols + cc];
                  count++;
                }
              }
            }
            out[centerIdx] = count > 0 ? sum / count : src[centerIdx];
          }
        }
        return out;
      };

      const smoothLum = blurForeground(blurForeground(rawLum));

      const nextCells: GlyphCell[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (!fgMask[i]) continue;

          // Trim isolated 1-pixel boundary specks
          let neighbors = 0;
          if (c > 0 && fgMask[i - 1]) neighbors++;
          if (c + 1 < cols && fgMask[i + 1]) neighbors++;
          if (r > 0 && fgMask[i - cols]) neighbors++;
          if (r + 1 < rows && fgMask[i + cols]) neighbors++;
          if (neighbors < 2) continue;

          const lum = smoothLum[i];
          const right = c + 1 < cols && fgMask[i + 1] ? smoothLum[i + 1] : 0;
          const down = r + 1 < rows && fgMask[i + cols] ? smoothLum[i + cols] : 0;
          const edge = Math.min(1, (Math.abs(lum - right) + Math.abs(lum - down)) * 4.2);

          // Stark black-and-white thresholded silhouette:
          // - Dark hair mass & shadow regions -> quiet uniform dashes ('-', ':')
          // - Sculptural light planes & outer silhouette contour -> brighter glyphs ('=', '+')
          const bwThreshold = lum > 0.46 ? 0.6 : 0.22;
          const tone = Math.min(1, Math.max(0.16, bwThreshold * 0.72 + edge * 0.56));
          const quantized = Math.round(tone * 3) / 3;
          const charIdx = Math.min(
            GLYPH_RAMP.length - 1,
            Math.max(1, Math.floor(quantized * (GLYPH_RAMP.length - 1)))
          );

          const px = offsetX + c * cellW;
          const py = offsetY + r * cellH;
          const u = cols > 1 ? c / (cols - 1) : 0.5;
          const v = rows > 1 ? r / (rows - 1) : 0.5;

          nextCells.push({
            baseX: px,
            baseY: py,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
            char: GLYPH_RAMP[charIdx],
            alpha: Math.min(0.88, 0.24 + quantized * 0.64),
            phase: u * 2.8 + v * 2.1,
          });
        }
      }

      cells = nextCells;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const nextWidth = parent.clientWidth;
      const nextHeight = parent.clientHeight;
      if (nextWidth <= 0 || nextHeight <= 0) {
        width = 0;
        height = 0;
        cells = [];
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildAbstractSilhouette(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    const parent = canvas.parentElement;
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && parent
        ? new ResizeObserver(() => resize())
        : null;
    if (resizeObserver && parent) {
      resizeObserver.observe(parent);
    }

    const render = (now: number) => {
      if (width > 0 && height > 0) {
        const elapsed = (now - startTime) / 1000;
        ctx.clearRect(0, 0, width, height);

        const ptr = pointerRef.current;
        ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';

        for (let i = 0; i < cells.length; i++) {
          const p = cells[i];
          const driftX = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.8 + p.phase) * 0.55;
          const driftY = prefersReducedMotion ? 0 : Math.cos(elapsed * 0.7 + p.phase) * 0.55;
          const targetX = p.baseX + driftX;
          const targetY = p.baseY + driftY;

          if (ptr.active && !prefersReducedMotion) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            const repelRadius = 72;
            if (dist < repelRadius && dist > 0.01) {
              const force = (1 - dist / repelRadius) * 4.4;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx += (targetX - p.x) * 0.09;
          p.vy += (targetY - p.y) * 0.09;
          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;

          ctx.fillStyle = `rgba(100, 255, 218, ${p.alpha})`;
          ctx.fillText(p.char, p.x, p.y);
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      resizeObserver?.disconnect();
    };
  }, [imgLoaded]);

  return (
    <div
      className="relative w-full h-full min-h-[360px] lg:min-h-[430px] cursor-crosshair"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        aria-label="Abstract ASCII hair and silhouette portrait"
      />
    </div>
  );
}
