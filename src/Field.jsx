import { useEffect, useRef } from 'react';
import { touch } from './device.js';

// A drifting field of ordered dither: scenery passing a window, reduced to pixels.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const smooth = (t) => t * t * (3 - 2 * t);

function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), u = smooth(x - xi), v = smooth(y - yi);
  const top = hash(xi, yi) + (hash(xi + 1, yi) - hash(xi, yi)) * u;
  const low = hash(xi, yi + 1) + (hash(xi + 1, yi + 1) - hash(xi, yi + 1)) * u;
  return top + (low - top) * v;
}

export default function Field({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Phones: under half the pixels, redrawn less often, and held still during scrolling.
    const CELL = touch ? 9 : 6, WAIT = touch ? 140 : 60, k = CELL / 6;
    let scrolled = -1000;
    const onScroll = () => (scrolled = performance.now());
    const css = getComputedStyle(document.documentElement);
    const colors = ['--pale', '--mid', '--accent'].map((name) => css.getPropertyValue(name).trim());
    let w = 0, h = 0, t = 0, last = 0, frame = 0, seen = true, pointer = null;

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      for (let y = 0; y < h; y++) {
        const ny = y / h;
        const edge = Math.pow(Math.abs(ny - 0.5) * 2, 2.2); // clear in the middle, where the words are
        for (let x = 0; x < w; x++) {
          let v = noise((x * k) / 22 + t * (0.4 + ny), (y * k) / 9) * 0.65 + noise((x * k) / 7 + t * 2 * (0.4 + ny), (y * k) / 5) * 0.35;
          v = v * 1.9 - 0.95 + edge * 0.75;
          if (pointer) v += Math.max(0, 1 - Math.hypot(x - pointer[0], y - pointer[1]) / 14) * 0.7;
          const level = Math.floor(v * 3 + BAYER[(y % 4) * 4 + (x % 4)] / 16);
          if (level < 1) continue;
          ctx.fillStyle = colors[Math.min(level, 3) - 1];
          ctx.fillRect(x, y, 1, 1);
        }
      }
    };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      w = canvas.width = Math.ceil(r.width / CELL);
      h = canvas.height = Math.ceil(r.height / CELL);
      paint();
    };
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer = [(e.clientX - r.left) / CELL, (e.clientY - r.top) / CELL];
    };
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (!seen || now - last < WAIT || (touch && now - scrolled < 200)) return;
      t += Math.min(now - last, 200) / 4000;
      last = now;
      paint();
    };

    const resize = new ResizeObserver(size);
    const view = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    resize.observe(canvas);
    view.observe(canvas);
    if (!touch) addEventListener('pointermove', move);
    addEventListener('scroll', onScroll, { passive: true });
    if (!still) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      removeEventListener('pointermove', move);
      removeEventListener('scroll', onScroll);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
