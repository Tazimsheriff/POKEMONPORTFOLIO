import { useEffect, useState } from 'react';
import SplitText from './rb/SplitText.jsx';
import AnimatedContent from './rb/AnimatedContent.jsx';
import LogoLoop from './rb/LogoLoop.jsx';
import FallingText from './rb/FallingText.jsx';
import Field from './Field.jsx';
import Works from './Works.jsx';
import Detail from './Detail.jsx';
import Swap from './Swap.jsx';
import { ME } from './data.js';
import { touch } from './device.js';

const BOOK = 'https://cal.com/tazim-sheriff.r-hrerfd';
const CAMPUS = 'https://sapienscampus.in';
const MAIL = 'mailto:tazimsheriffr@gmail.com';
const LINKS = [
  ['GitHub', 'https://github.com/Tazimsheriff'],
  ['LinkedIn', 'https://www.linkedin.com/in/tazim-sheriff-r-15a355230/'],
  ['Email', MAIL],
];
const LINES = [['Engineer who', 'ships agents'], ['Student who', 'fills rooms'], ['Builder who', 'gathers people']];
const FRIENDS = ['Notion', 'MLH', 'Tamilpreneurship Builds', 'CodeOn JVM']
  .map((name) => ({ node: <span className="friend">{name}</span>, title: name }));

// Picked from the skill lists, one tile each.
const TILES = ['Voice AI', 'Multi-agent systems', 'RAG', 'Computer vision', 'TinyML', 'ROS 2', 'SLAM', 'ESP32', 'Arduino',
  'Python', 'JavaScript', 'C++', 'React', 'Node', 'Webhooks', 'Events', 'Partnerships', 'Sponsorships'];
const HIGHLIGHT = ['Voice AI', 'ROS 2', 'React', 'Events'];

function Headline() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setI((n) => (n + 1) % LINES.length), 4000);
    return () => clearInterval(timer);
  }, []);
  return (
    <h1 key={i} aria-label="Engineer who ships agents and fills rooms">
      {LINES[i].map((line) => (
        touch
          ? <span key={line} className="swap">{line}</span>
          : <SplitText key={line} tag="span" text={line} delay={28} duration={0.8} rootMargin="0px" />
      ))}
    </h1>
  );
}

const Rise = ({ children }) => <AnimatedContent distance={28}>{children}</AnimatedContent>;

export default function App() {
  return (
    <>
      <nav className="top">
        <div className="chip">
          <a href="#top" aria-label="Back to top"><img src="me.jpg" alt="" /></a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
        </div>
        <a className="solid" href={BOOK} target="_blank" rel="noopener">Let’s talk ↗</a>
      </nav>

      <header className="hero" id="top">
        <Field className="field" />
        <div className="words">
          <Headline />
          <p>I’m Tazim, building AI agents, automation and the odd robot in Chennai, and leading <a className="inline" href={CAMPUS} target="_blank" rel="noopener">Sapiens Campus</a> so other students have a room to build in.</p>
        </div>
      </header>

      <main>
        <section id="work">
          <Works projects={ME.projects} />
        </section>

        <section id="about">
          <Rise>
            <div className="statement">
              <Swap lines={[
                <p>In 2026 I ran <em>{ME.numbers[1][0]} offline events</em> and reached <em>{ME.numbers[0][0]} students</em>.</p>,
                <p>I raised up to <em>₹40k in event funding</em> and made <em>₹45k in profits</em>.</p>,
                <p>In my second year I made <em>₹35k</em> as an intern <em>building agents for WhatsApp campaigns</em>.</p>,
              ]} />
            </div>
          </Rise>
          <div className="friends">
            <LogoLoop logos={FRIENDS} speed={35} gap={64} logoHeight={28} />
          </div>
          <ol>
            {ME.journey.map((j) => (
              <li key={j.at}>
                <Rise>
                  <details>
                    <summary><h3>{j.role}</h3><span>
                        {j.url ? <a className="inline" href={j.url} target="_blank" rel="noopener">{j.at}</a> : j.at}
                        {j.after}
                      </span><time>{j.when}</time></summary>
                    {j.note && <p>{j.note}</p>}
                    <Detail job={j} />
                  </details>
                </Rise>
              </li>
            ))}
          </ol>
          <dl>
            {ME.skills.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>
      </main>

      <footer>
        <div className="reach">
          <a className="mail" href={MAIL}>{MAIL.slice('mailto:'.length)}</a>
          <p>{LINKS.slice(0, 2).map(([name, href]) => <a key={name} href={href} target="_blank" rel="noopener">{name}</a>)}</p>
        </div>
        <FallingText className="pile" text={TILES} highlightWords={HIGHLIGHT} variant="tiles" trigger="scroll"
          accentColor="#ff5314" fontSize="clamp(.9rem, 1.8vw, 1.2rem)" bounciness={0.35} />
        <p className="sign">Tazim Sheriff</p>
        <small>© 2026, Chennai</small>
      </footer>
    </>
  );
}
