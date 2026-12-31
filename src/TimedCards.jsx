import { useEffect, useRef, useState } from 'react';

const HOLD = 6000;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const art = (p) => p.image
  ? { backgroundImage: `url("${p.image}")` }
  : { backgroundImage: 'linear-gradient(150deg, var(--accent), var(--deep))' };

// Full-width project stage. The next card grows from its place into the background.
export default function TimedCards({ projects }) {
  const [now, setNow] = useState(0);
  const [next, setNext] = useState(null);
  const [paused, setPaused] = useState(still);
  const stage = useRef(null), incoming = useRef(null), bar = useRef(null);
  const from = useRef(null), elapsed = useRef(0), hover = useRef(false), inView = useRef(false);
  const count = projects.length;

  const go = (i, card) => {
    if (next !== null || i === now) return;
    elapsed.current = 0;
    if (still) return setNow(i);
    from.current = (card || stage.current.querySelector('.card')).getBoundingClientRect();
    setNext(i);
  };

  useEffect(() => {
    if (next === null) return;
    const s = stage.current.getBoundingClientRect(), r = from.current;
    const grow = incoming.current.animate([
      { clipPath: `inset(${r.top - s.top}px ${Math.max(0, s.right - r.right)}px ${s.bottom - r.bottom}px ${r.left - s.left}px round 14px)` },
      { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
    ], { duration: 750, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
    grow.onfinish = () => { setNow(next); setNext(null); };
    return () => { grow.onfinish = null; };
  }, [next]);

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => (inView.current = e.intersectionRatio > 0.6), { threshold: 0.6 });
    watch.observe(stage.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    let frame, last = performance.now();
    const tick = (t) => {
      const dt = Math.min(t - last, 100);
      last = t;
      const focused = stage.current.parentElement.querySelector(':focus-visible');
      if (!paused && !hover.current && inView.current && next === null && !focused) elapsed.current += dt;
      bar.current.style.transform = `scaleX(${Math.min(elapsed.current / HOLD, 1)})`;
      if (elapsed.current >= HOLD) go((now + 1) % count);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  });

  const p = projects[now];
  const rest = projects.slice(1).map((_, k) => (now + k + 1) % count);
  const hold = { onPointerEnter: () => (hover.current = true), onPointerLeave: () => (hover.current = false) };

  return (
    <div className="works" aria-roledescription="carousel" aria-label="Projects">
      <div className="stage" ref={stage} {...hold}>
        <div className="bg" style={art(p)} />
        {next !== null && <div className="bg" ref={incoming} style={art(projects[next])} />}
        <div className="deck">
          {rest.map((i) => (
            <button key={i} type="button" className="card" style={art(projects[i])} title={projects[i].title}
              aria-label={`Show ${projects[i].title}`} onClick={(e) => go(i, e.currentTarget)} />
          ))}
        </div>
        <div className="timer"><i ref={bar} /></div>
      </div>
      <div className="caption" key={now}>
        <span className="tag">{p.kind}</span>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
      </div>
      <div className="controls">
        <button type="button" aria-label="Previous project" onClick={() => go((now - 1 + count) % count)}>←</button>
        <button type="button" aria-label="Next project" onClick={() => go((now + 1) % count)}>→</button>
        <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
        {p.link && <a href={p.link} target="_blank" rel="noopener">View project ↗</a>}
      </div>
    </div>
  );
}
