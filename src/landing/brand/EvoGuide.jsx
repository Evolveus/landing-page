import { useState } from 'react';
import { Rv } from './chrome';
import { Icon } from '../_shared/Icon';
import './evo-guide.css';
import EvoFlight from './EvoFlight';

const examples = [
  ['Assist', 'listening', 'Give Kavya ten more minutes on the midterm.', 'Only Kavya’s deadline will change. Everyone else keeps the original finish time.', 'Proposed extension', '14:30 → 14:40', 'Confirm extension', 'Kavya’s sample deadline is now 14:40.'],
  ['Draft', 'thinking', 'Draft a question from my notes on binary search.', 'Here’s a question for your bank. Review it before saving.', 'Algorithms · Short answer', 'Why must the input be sorted for binary search to work?', 'Keep draft', 'Draft added to the sample bank.'],
  ['Grade', 'asking', 'Check this answer against my rubric.', 'The student explains how the search interval halves but misses the requirement for sorted input.', 'Suggested mark · Faculty review', '3 / 4 marks', 'Accept mark', 'Mark accepted in this example. Results remain unpublished.'],
  ['Report', 'happy', 'What should I revisit with Section B?', 'Graphs had the lowest accuracy. Start with a short exercise on graph traversal.', 'Topic accuracy · Midterm', [['Graphs', 48], ['Sorting', 76], ['Trees', 81]]],
];

export default function EvoGuide({ index: active, onSelect }) {
  const [manual, select] = useState(0);
  const index = active ?? manual;
  const [confirmed, setConfirmed] = useState({});
  const accepted = confirmed[index];
  const pose = examples[index][1];
  return (
    <>
    {onSelect && <EvoFlight>{scene => (
      <EvoFace pose={scene === 'demo' ? (accepted ? 'happy' : pose) :
        ['hero', 'footer', 'contact'].includes(scene) ? 'happy' : 'listening'} />
    )}</EvoFlight>}
    <section id="evo"  className="exhibit evo-studio">
      <div className="rg-wrap">
        <Rv>
          <p className="rg-mono">AI for faculty</p>
          <h2>Meet <em>Evo.</em></h2>
          <p>Ask about a class, draft a question or review a mark. Evo Assist asks for confirmation before making changes.</p>
          <div className="evo-orbit" aria-hidden="true">
            <i /><i /><i />
            {!onSelect && <EvoFace pose={accepted ? 'happy' : pose} />}
          </div>
        </Rv>
        <Rv className="evo-console" delay={120}>
          <div className="evo-title">
            <img src="/evo/evo-flat.svg" alt="" /> Try Evo
            <span aria-hidden="true">0{index + 1} <span>/ 0{examples.length}</span></span>
          </div>
          <div className="switch-row" style={{ '--tab': index }}>
            {examples.map(([name], i) => <button key={name} aria-pressed={i === index} onClick={() => (active == null ? select : onSelect)(i)}>{name}</button>)}
          </div>
          {onSelect && <div className="evo-progress" aria-hidden="true"><i /></div>}
          <div className="evo-panels" aria-live="polite">
            {examples.map(([name, , prompt, reply, label, result, action, done], i) => (
              <div className="evo-chat" key={name} aria-hidden={i !== index}>
                <p>{prompt}</p>
                <div className="evo-reply">
                  <b><img src="/evo/evo-flat.svg" alt="" /> Evo</b>
                  <p>{reply}</p>
                  <div className="evo-result">
                    <small>
                      <Icon name={confirmed[i] ? 'checkCircle' : ['clock', 'fileText', 'edit', 'chart'][i]} size={15} />
                      {confirmed[i] ? 'Demo complete' : label}
                    </small>
                    {confirmed[i] ? <strong>{done}</strong> : <EvoResult name={name} result={result} />}
                    {action && <button onClick={() => setConfirmed(old => ({ ...old, [i]: !old[i] }))}>
                      {confirmed[i] ? 'Reset example' : action} <Icon name={confirmed[i] ? 'arrowRight' : 'check'} size={15} />
                    </button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <small>Sample data · AI features are optional. Reports are premium.</small>
        </Rv>
      </div>
    </section>
    {onSelect && <div className="evo-track" data-count={examples.length} aria-hidden="true" />}
    </>
  );
}

function EvoResult({ name, result }) {
  if (name === 'Report') {
    return <div className="evo-bars">
      {result.map(([topic, score]) => (
        <div key={topic}>{topic}<span><i style={{ width: score + '%' }} /></span>{score}%</div>
      ))}
    </div>;
  }
  if (name === 'Grade') {
    return <div className="evo-mark">
      <strong>{result}</strong>
      <span aria-hidden="true"><i /><i /><i /><i /></span>
    </div>;
  }
  if (name === 'Assist') {
    const [from, to] = result.split(' → ');
    return <strong className="evo-time"><span>{from}</span> <Icon name="arrowRight" size={18} /> {to}</strong>;
  }
  return <strong>{result}</strong>;
}

function EvoFace({ pose }) {
  return (
    <svg className="evo-face" viewBox="0 0 240 240">
      <defs>
        <radialGradient id="evo-body" cx=".34" cy=".25" r=".8">
          <stop stopColor="#91f8a9" /><stop offset=".42" stopColor="#24c86b" /><stop offset="1" stopColor="#05724c" />
        </radialGradient>
        <radialGradient id="evo-shine">
          <stop stopColor="white" stopOpacity=".9" /><stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="99" fill="url(#evo-body)" stroke="#78e9aa" strokeWidth=".8" />
      <ellipse cx="75" cy="61" rx="29" ry="15" transform="rotate(-36 75 61)" fill="url(#evo-shine)" />
      <path d="M195 76Q205 90 207 111" fill="none" stroke="#fff9" strokeWidth="3" />
      <g transform={pose === 'thinking' ? 'translate(-23 -14)' : 'rotate(6 120 120)'}>
        <g className="evo-eyes" fill="#092b20">
          {pose === 'happy' ? <path d="M79 121a17 21 0 0 1 34 0m26 0a17 21 0 0 1 34 0" fill="none" stroke="#092b20" strokeWidth="14" /> :
            <><rect x="93" y="83" width="21" height="49" rx="10.5" /><rect x="151" y="83" width="19" height={pose === 'asking' ? 33 : 49} rx="9.5" /></>}
        </g>
      </g>
      <g className="evo-signal" fill="none" stroke="#a2efbf" strokeWidth="5">
        <path d="M187 31Q201 40 209 53" /><path d="M193 20Q210 31 220 47" /><path d="M198 9Q219 21 231 41" />
      </g>
    </svg>
  );
}
