import { useState } from 'react';
import SpotlightCard from './rb/SpotlightCard.jsx';

// Two-column project cards, four at first.
export default function Works({ projects }) {
  const [all, setAll] = useState(false);
  return (
    <>
      <h2 className="heading">Works</h2>
      <div className="works">
        {(all ? projects : projects.slice(0, 4)).map((p) => (
          <SpotlightCard key={p.title} className="work" theme="light" spotlightColor="#ff5314" intensity={0.45}>
            <a href={p.link} target="_blank" rel="noopener">
              {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span className="blank">{p.title}</span>}
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </a>
          </SpotlightCard>
        ))}
      </div>
      <button type="button" className="more" aria-expanded={all} onClick={() => setAll(!all)}>
        {all ? 'Show fewer' : 'View all'}
      </button>
    </>
  );
}
