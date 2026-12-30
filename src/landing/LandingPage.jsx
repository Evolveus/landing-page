import { useState } from 'react';
import { Nav, Footer, ContactSection, Rv } from './brand/chrome';
import { useReveal } from './brand/pageMotion';
import { useCampusParallax } from './brand/useCampusParallax';
import { Icon } from './_shared/Icon';
import { KnowledgeGraph } from './brand/HomeFeatures';
import FeatureCatalogue from './brand/FeatureCatalogue';
import EvoGuide from './brand/EvoGuide';
import { TRUST, JOURNEY_BRIEF, JOURNEY_CTA } from './content';
import './brand/register.css';
import './campus.css';

function CampusHero() {
  return (
    <header className="campus-hero" id="top">
      <img className="campus-view" src="/campus.webp" alt="" fetchPriority="high" />
      <svg className="campus-flight" viewBox="0 0 260 140" aria-hidden="true">
        <path d="M4 132C80 126 135 35 92 46S113 153 209 37" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="5 6" />
        <g stroke="currentColor" strokeWidth="2">
          <path d="M185 25L251 5L226 58L213 37Z" fill="var(--brand-pale)" />
          <path d="M205 34L251 5L213 37L205 51Z" fill="currentColor" />
          <path d="M205 51L218 44L213 37Z" fill="var(--paper)" />
        </g>
      </svg>
      <div className="campus-copy">
        <div className="campus-label rg-mono">University assessment platform</div>
        <h1>University exams,<br /><em>made simple.</em></h1>
        <p>Set papers, run secure exams and grade with AI. See exactly what each student needs to practise next.</p>
        <div className="campus-actions">
          <a className="rg-btn" href="#contact">Book a walkthrough <Icon name="arrowRight" size={17} /></a>
          <a className="rg-btn rg-btn--soft" href="#features">Explore features <Icon name="arrowDown" size={16} /></a>
        </div>
      </div>
    </header>
  );
}

export default function LandingPage() {
  const root = useReveal();
  const { example, jumpToExample } = useCampusParallax(root);
  const { deploy } = JOURNEY_BRIEF;
  return (
    <div className="rg campus motion-on" ref={root}>
      <Nav />
      <CampusHero />
      <div className="campus-proof">
        <div className="rg-wrap">
          <div><small className="rg-mono">In use at</small><img src={TRUST.logo} alt={TRUST.org} /></div>
          {TRUST.figures.map(({ n, l }) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
        </div>
      </div>
      <Insights />
      <FeatureCatalogue />
      <div className="evo-stage">
        <EvoGuide index={example} onSelect={jumpToExample} />
        <div className="topic-cover">
          <Rv as="section" className="rg-wrap exhibit topic-lab" id="knowledge-graph">
            <div><p className="rg-mono">Interactive topic map</p>
              <h2>Where does the class <em>get stuck?</em></h2>
              <p>Pick a topic to explore sample questions, learning outcomes and class performance. Use the dots to switch subjects.</p>
            </div>
            <KnowledgeGraph />
          </Rv>
        </div>
      </div>
      <Rv as="section" className="rg-wrap exhibit campus-host" id="deployment">
        <div><p className="rg-mono">Deployment</p><h2>Choose where <em>your data lives.</em></h2><a href="/product#deployment">{deploy.more} <Icon name="arrowRight" size={15} /></a></div>
        {deploy.items.map(item => <div key={item.label}><Icon name={item.label === 'Our cloud' ? 'layers' : 'shieldCheck'} size={32} /><h3>{item.label}</h3><p>{item.text}</p></div>)}
        <div className="campus-questions">
          <details>
            <summary>Can we use our own AI models?</summary>
            <p>Yes. Your organisation administrator can connect a provider account or a self-hosted model. Usage on your account is billed by your provider and doesn’t consume Evolveus credits.</p>
          </details>
          <details>
            <summary>Who controls access?</summary>
            <p>Administrators assign roles for students, faculty and department managers. They can enable Evo Assist across the institution and restrict who can create premium reports.</p>
          </details>
          <details>
            <summary>Can we bring our existing question banks?</summary>
            <p>Import questions from Moodle, Canvas or Blackboard using QTI 2.1 or 3.0 packages. You can also export questions in QTI 2.1.</p>
          </details>
        </div>
      </Rv>
      <ContactSection cta={JOURNEY_CTA} />
      <Footer />
    </div>
  );
}

const learners = [
  { name: 'Asha', scores: [92, 84, 30, 82], focus: 'Trace a recursive call and identify its base case.' },
  { name: 'Rohan', scores: [86, 90, 82, 30], focus: 'Practise finding a path between two nodes in a graph.' },
];

function Insights() {
  const [selected, select] = useState(0);
  const student = learners[selected];
  return (
    <section className="rg-wrap exhibit insight" id="student-insights">
      <Rv>
        <p className="rg-mono">Student insights</p>
        <h2>Same score.<br /><em>Different needs.</em></h2>
        <p>Two students scored 72%. One struggled with recursion, the other with graphs. Topic-level results help faculty decide who needs support and give students a place to start.</p>
        <a href="#mastery">Explore student insights <Icon name="arrowDown" size={16} /></a>
      </Rv>
      <Rv className="score-sheet" delay={100}>
        <div className="switch-row">
          {learners.map(({name}, i) => <button key={name} aria-pressed={selected === i} onClick={() => select(i)}>{name} · 72%</button>)}
        </div>
        <div aria-live="polite">
          {['Arrays', 'Pointers', 'Recursion', 'Graphs'].map((topic, i) => (
            <div className="score-line" key={topic}>
              {topic}<span><i style={{width: student.scores[i] + '%'}} data-focus={student.scores[i] < 50} /></span>{student.scores[i]}%
            </div>
          ))}
          <div className="practice"><b>Next for {student.name}</b>{student.focus}</div>
        </div>
        <small>Illustrative results · Data structures</small>
      </Rv>
    </section>
  );
}
