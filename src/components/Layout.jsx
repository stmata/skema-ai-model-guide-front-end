import { useGuide } from '../lib/guide.js';
import ExternalLink from './ExternalLink.jsx';

const FACTS = [
  { figure: '80×', text: 'price gap between the top and bottom model of one vendor',
    hint: 'GPT-6.3 Astra at $8 / $40 against GPT-6 Luna at $0.10 / $0.50 per million tokens. The same ratio holds between Claude Fable 5.2 and Claude Haiku 5.5.' },
  { figure: '8×', text: 'more energy per request on a frontier model than on a small one, before reasoning',
    hint: 'Estimated 2.3 Wh against 0.3 Wh for one standard request. With high reasoning the frontier figure rises to about 17 Wh.' },
  { figure: '3×', text: 'more use of small task-specific models than general LLMs by 2027, says Gartner',
    hint: 'Gartner forecast, April 2025: task-specific models answer faster and use less computing power.' },
  { figure: '11–57%', text: 'of references invented when models cite from memory',
    hint: 'Audit of 10 commercial models across 69,557 generated citations (Naser, 2026). Always open a source before citing it.' },
];

export function Header({ views, current }) {
  return (
    <header className="mast">
      <div className="wrap">
        <a className="brand" href="#finder">
          <img src="./logo-mark.png" alt="" />
          <div>
            <b>SKEMA</b>
            <span>CLAVIS - AI MODEL GUIDE</span>
          </div>
        </a>
        <nav className="nav" aria-label="Sections">
          {views.map((v) => (
            <a key={v.id} href={`#${v.id}`} aria-current={v.id === current ? 'page' : undefined}>
              {v.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Intro() {
  return (
    <section className="intro">
      <div className="wrap">
        <span className="rule" />
        <h1>The smallest model that does the job</h1>
        <p>
          A guide for SKEMA Business School students, faculty and staff. Pick a task, see which tier fits, what it
          costs, and what to check before you rely on the answer.
        </p>
        <div className="facts">
          {FACTS.map((f) => (
            <div className="fact" key={f.figure} data-hint={f.hint}>
              <b className="num">{f.figure}</b>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { data } = useGuide();
  const read = new Date(`${data.meta.verified}T12:00:00`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  return (
    <footer>
      <div className="wrap">
        <span>
          <img src="./logo-mark.png" alt="" />
          <span className="org">SKEMA Business School · AI Innovation Center · AI Factory</span>
        </span>
        <span id="foot-meta">Data version {data.meta.version} · prices read {read}</span>
        <span>
          White paper: <ExternalLink href="./docs/skema-ai-model-white-paper-en.pdf">English (PDF)</ExternalLink> ·{' '}
          <ExternalLink href="./docs/skema-ai-model-white-paper-fr.pdf">Français (PDF)</ExternalLink>
        </span>
      </div>
    </footer>
  );
}

export function EvidenceCards({ items }) {
  return (
    <div className="ev">
      {items.map((e) => (
        <article key={e.id}>
          <b className="num">{e.figure}</b>
          <p>{e.claim}</p>
          <small>
            <ExternalLink href={e.url}>{e.source}</ExternalLink> · {e.limit}
          </small>
        </article>
      ))}
    </div>
  );
}
