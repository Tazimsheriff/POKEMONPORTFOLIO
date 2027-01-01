import { useEffect, useRef, useState } from 'react';
import PixelSwap from './rb/PixelSwap.jsx';
import { touch } from './device.js';

// Cycles through the lines every few seconds, but only while they are on screen.
export default function Swap({ lines }) {
  const box = useRef(null);
  // PixelSwap has two layers, so each new line is loaded into the hidden one.
  const [view, setView] = useState({ next: 1, slots: [0, 1], active: false });

  useEffect(() => {
    let seen = false;
    const watch = new IntersectionObserver(([entry]) => (seen = entry.isIntersecting), { threshold: 0.6 });
    watch.observe(box.current);
    const timer = setInterval(() => {
      if (!seen || document.hidden) return;
      setView(({ next, slots, active }) => {
        const updated = [...slots];
        updated[active ? 0 : 1] = next;
        return { next: (next + 1) % lines.length, slots: updated, active: !active };
      });
    }, 4500);
    return () => {
      watch.disconnect();
      clearInterval(timer);
    };
  }, [lines.length]);

  return (
    <div ref={box} className="swap-box">
      {/* unseen copies hold the height of the tallest line, so nothing below jumps */}
      {lines.map((line, i) => <div key={i} className="swap-size" aria-hidden="true">{line}</div>)}
      <PixelSwap className="swapper" firstContent={lines[view.slots[0]]} secondContent={lines[view.slots[1]]}
        active={view.active} intro={false} trigger="none" pattern="left-to-right" pixelSize={touch ? 32 : 24}
        duration={600} aspectRatio="auto" />
    </div>
  );
}
