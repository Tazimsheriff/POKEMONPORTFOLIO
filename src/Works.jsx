import SpotlightCard from './rb/SpotlightCard.jsx';
import { touch } from './device.js';

// The spotlight follows a mouse, so touch screens get a plain card.
const Card = touch
  ? ({ children }) => <div className="work plain">{children}</div>
  : ({ children }) => (
    <SpotlightCard className="work" theme="light" spotlightColor="#ff5314" intensity={0.45}>{children}</SpotlightCard>
  );

// Two-column project cards, four at first.
export default function Works({ projects }) {
  return (
    <>
      <h2 className="heading">Works</h2>
      <div className="works">
        {projects.slice(0, 4).map((p) => (
          <Card key={p.title}>
            <a href={p.link} target="_blank" rel="noopener">
              {p.image ? <img src={p.image} alt="" loading="lazy" decoding="async" width="960" height="600" /> : <span className="blank">{p.title}</span>}
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </a>
          </Card>
        ))}
      </div>
      <a className="more" href="projects.html" target="_blank">View all projects ↗</a>
    </>
  );
}
