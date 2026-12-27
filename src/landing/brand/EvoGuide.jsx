import { useState } from 'react';
import './evo-guide.css';

const examples = [
  ['Understands', 'Two 72s. Two different next steps.', 'Asha could teach graphs to Rohan. He could help her trace a recursive call. Both averaged 72 across four equally weighted topics.'],
  ['Creates', 'Start with your lecture notes.', 'Evo drafts questions and tags the topic and difficulty. You decide which questions make the paper.', 'Draft question', 'How many comparisons might binary search need for 1,024 sorted items?'],
  ['Examines', 'Ask why an answer works.', 'In the follow-up beta, Evo can ask a student to explain the assumption behind an answer.', 'Student · I’d use binary search.', 'Evo · What if the list isn’t sorted?'],
  ['Grades', 'Show the reasoning behind a mark.', 'Evo suggests a mark and a remark against your rubric. Faculty review the answer and decide the final mark.', 'Suggested mark · 3 / 4', 'Correct algorithm and complexity. The answer leaves out the requirement for sorted input.'],
  ['Reports', 'Decide what to revisit on Monday.', 'Compare topic results across a class and choose a concept to teach again.', 'Section B · Mid-term', 'Trees 81% · Sorting 76% · Graphs 48%'],
  ['Assists', 'Make a change in plain words.', 'Ask Evo to extend an exam for one student. Check the proposal before you confirm it.', 'Extend Kavya’s time by ten minutes.', 'Proposed change · Mid-term · Kavya · +10 minutes. Awaiting faculty confirmation.'],
];

// One pose per example, same order.
const poses = ['evo', 'evo-thinking', 'evo-asking', 'evo', 'evo-happy', 'evo-listening'];

export default function EvoGuide() {
  const [index, setIndex] = useState(0);
  const [, title, description, label, result] = examples[index];
  return (
    <section id="evo" className="evo-guide" aria-label="Meet Evo">
      <div className="rg-wrap">
        <p className="hf-eyebrow">Meet Evo · Choose an example</p>
        <div className="evo-choices">
          {examples.map(([name], i) => (
            <button key={name} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>Evo {name}</button>
          ))}
        </div>
        <div className="evo-example" aria-live="polite">
          <img className="evo-figure" src={`/evo/${poses[index]}.svg`} alt="" width="240" height="240" />
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
            <a href="#contact">Book a walkthrough →</a>
          </div>
          <div className="evo-sample">
            <small>Illustrative example</small>
            {index === 0 ? (
              <table>
                <thead><tr><th>Topic</th><th>Asha</th><th>Rohan</th></tr></thead>
                <tbody>{[['Arrays',92,86],['Pointers',84,90],['Recursion',30,82],['Graphs',82,30]].map(([topic,a,b]) => (
                  <tr key={topic}><th scope="row">{topic}</th><td>{a}</td><td>{b}</td></tr>
                ))}</tbody>
                <tfoot><tr><th>Average</th><td>72</td><td>72</td></tr></tfoot>
              </table>
            ) : <><h3>{label}</h3><p>{result}</p></>}
          </div>
        </div>
      </div>
    </section>
  );
}
