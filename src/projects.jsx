import { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import CircularCarousel from './rb/CircularCarousel.jsx';
import HoloCard from './rb/HoloCard.jsx';
import TargetCursor from './rb/TargetCursor.jsx';
import list from './repos.json';
import descriptions from './descriptions.json';
import { ME } from './data.js';
import { cardArt, loadImage, month, title } from './cardArt.js';
import { touch } from './device.js';
import './projects.css';

// Written descriptions take the place of missing or casual GitHub ones.
const HIDDEN = ['test_demo'];
const repos = list.filter((r) => !HIDDEN.includes(r.name)).map((r) => ({ ...r, desc: descriptions[r.name] || r.desc }));

// The carousel holds one set at a time, so 47 cards don't all render at once.
const SIZE = 12;
const sets = Math.ceil(repos.length / SIZE);
const shotFor = (repo) => ME.projects.find((p) => p.image && (p.link === repo.live || p.link === repo.url))?.image;

function Projects() {
  const [set, setSet] = useState(0);
  const [at, setAt] = useState(0);
  const [items, setItems] = useState([]);
  const shown = useMemo(() => repos.slice(set * SIZE, (set + 1) * SIZE), [set]);
  const repo = shown[at] || shown[0];

  useEffect(() => {
    let stale = false;
    (async () => {
      await Promise.all([document.fonts.load('italic 70px "Instrument Serif"'), document.fonts.load('600 34px Geist')]).catch(() => {});
      const drawn = await Promise.all(shown.map(async (r) => {
        const shot = shotFor(r);
        return { src: cardArt(r, shot && await loadImage(shot)), title: title(r.name) };
      }));
      if (!stale) setItems(drawn);
    })();
    return () => (stale = true);
  }, [shown]);

  const turn = (by) => {
    setAt(0);
    setSet((s) => (s + by + sets) % sets);
  };

  return (
    <>
      <TargetCursor targetSelector=".cursor-target" cursorColor="#ffffff" cursorColorOnTarget="#ff5314" />
      <header>
        <a className="cursor-target back" href="./">← Back to portfolio</a>
        <h1>All projects</h1>
        <p>{repos.length} public repositories on GitHub. Drag the ring, or pick a card.</p>
      </header>

      <main>
        <div className="ring">
          {items.length > 0 && (
            <CircularCarousel items={items} cardWidth={touch ? 130 : 190} aspectRatio={600 / 840} gap={touch ? 14 : 26}
              curve={touch ? 0 : undefined} autoplay="step" interval={5} fadeColor="#0d0d0d" onChange={setAt} />
          )}
        </div>
        <div className="sets">
          <button type="button" className="cursor-target" onClick={() => turn(-1)}>← Newer</button>
          <span>{set * SIZE + 1}–{set * SIZE + shown.length} of {repos.length}</span>
          <button type="button" className="cursor-target" onClick={() => turn(1)}>Older →</button>
        </div>

        <section className="focus" aria-live="polite">
          {items[at] && <HoloCard key={`${set}-${at}`} image={items[at].src} alt={title(repo.name)} width={touch ? 260 : 320}
            intensity={0.4} edgeSparkle={0.35} glare={0.35} />}
          <div>
            <h2>{title(repo.name)}</h2>
            <p>{repo.desc || 'No description on GitHub yet.'}</p>
            <p className="meta">{[repo.lang, repo.fork && 'Fork', `Updated ${month(repo.pushed)}`].filter(Boolean).join(' / ')}</p>
            <p className="links">
              <a className="cursor-target" href={repo.url} target="_blank" rel="noopener">Code ↗</a>
              {repo.live && <a className="cursor-target" href={repo.live} target="_blank" rel="noopener">Live site ↗</a>}
            </p>
          </div>
        </section>

        <ul className="all">
          {repos.map((r) => (
            <li key={r.name}>
              <a className="cursor-target" href={r.url} target="_blank" rel="noopener">
                <b>{title(r.name)}</b>
                <span>{[r.lang, r.fork && 'Fork', r.stars > 0 && `★ ${r.stars}`, month(r.pushed)].filter(Boolean).join(' / ')}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<Projects />);
