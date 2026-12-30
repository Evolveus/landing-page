import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../_shared/Icon';
import { FeatureIllustration } from './HomeFeatures';
import './catalogue.css';
import './catalogue-motion.css';

const groups = [
  {
    id: 'mastery', title: 'Student experience', screen: 'insights',
    benefit: 'Show each student which topics to practise next.',
    rows: [
      ['Personal dashboard', 'Find upcoming quizzes, active courses and recent results in one place.'],
      ['Exam workspace', 'Move between questions, flag answers for review and check remaining time.'],
      ['Performance trends', 'Follow scores and participation across courses, including missed quizzes.'],
      ['Practice priorities', 'Identify topics that need attention and compare an attempt with the class.'],
      ['Calendar sync', 'Keep course events and assessment dates in a connected calendar.'],
    ],
  },
  {
    id: 'reports', title: 'Analytics and reports', visual: 'analytics', screen: 'report-page',
    benefit: 'Spot gaps across a cohort before the next exam.',
    rows: [
      ['Topic mastery', 'Track accuracy across exams and compare topics using a course heatmap.'],
      ['Question analysis', 'Inspect responses and option choices to find questions that confused the class.'],
      ['Course outcomes', 'Connect questions to learning outcomes and review performance across assessments.'],
      ['Excel exports', 'Download results for individual assessments, courses or semesters.'],
      ['Evo Reports · Premium', 'Generate PDF reports with charts, findings and a ranked action plan for a course, exam, student or faculty member.'],
    ],
  },
  {
    id: 'before', title: 'Question banks', screen: 'bank-workspace',
    benefit: 'Build new papers from questions your faculty already share.',
    rows: [
      ['Shared libraries', 'Organise questions by course and topic, then share banks with other faculty.'],
      ['Academic tagging', 'Tag difficulty, Bloom’s level and course outcomes so faculty can balance a paper.'],
      ['Bulk import and QTI', 'Upload questions in bulk or transfer banks between Moodle, Canvas and other platforms using QTI.'],
      ['Questions from notes', 'Upload a PDF and review drafts from Evo before saving them.'],
      ['Paper builder', 'Choose questions from your bank, organise sections, assign marks and preview the paper.'],
    ],
  },
  {
    id: 'formats', title: 'Question formats', screen: 'question-canvas',
    benefit: 'Combine written answers, diagrams and conversation in one paper.',
    rows: [
      ['Single and multiple choice', 'Set one or more correct options and choose how partial marks are awarded.'],
      ['Short responses', 'Use true or false, fill in the blanks and matching questions.'],
      ['Written answers and files', 'Collect descriptive answers or ask students to upload their work.'],
      ['Canvas drawings · Beta', 'Let students sketch diagrams and circuits directly in the exam.'],
      ['Conversational exams · Beta', 'Ask students to explain their reasoning with AI follow-up questions.'],
    ],
  },
  {
    id: 'marking', title: 'Coding assessments', visual: 'coding', screen: 'coding-breakdown',
    benefit: 'Run code against hidden tests and see which cases students missed.',
    rows: [
      ['Multi-language editor', 'Students can write and run code in languages including Python, Java, JavaScript and C++.'],
      ['Hidden test cases', 'Check submissions against unseen inputs as well as the examples students can try.'],
      ['Test case analysis', 'See which cases failed and compare results across the class.'],
      ['AI code verification', 'Add an optional AI check to the results from automated tests.'],
      ['GitHub assignments', 'Give individuals or groups private repositories and run tests on submissions when the integration is enabled.'],
    ],
  },
  {
    id: 'security', title: 'Exam security', screen: 'live-monitoring',
    benefit: 'Restrict lab access and review flagged activity during exams.',
    rows: [
      ['Safe Exam Browser and kiosk', 'Restrict access to other applications during a supervised exam.'],
      ['Lab and network restrictions', 'Limit exam access to approved labs and networks.'],
      ['Access and timing', 'Select participants, schedule the exam, require a password and grant individual extensions.'],
      ['Exam progress', 'Track which students have started, are still writing or have submitted.'],
      ['Violation logs', 'Review recorded events such as tab switches and exits from fullscreen before deciding what action to take.'],
    ],
  },
  {
    id: 'grading', title: 'Grading and review', visual: 'written', screen: 'grading-remark',
    benefit: 'Give every mark a reason and leave the final decision to faculty.',
    rows: [
      ['Answer keys and scoring', 'Set correct answers, partial credit and negative marks for the paper.'],
      ['Rubric-based grading', 'Use your model answer and evaluation guidelines to assess written responses.'],
      ['AI remarks', 'Evo can suggest a mark and explain the reasoning for each written answer.'],
      ['Faculty review', 'Inspect individual answers, adjust marks and edit feedback before publication.'],
      ['Result release', 'Control when students can see their scores and which details they can review.'],
    ],
  },
  {
    id: 'assistant', title: 'Evo for faculty', screen: 'assistant',
    benefit: 'Ask about a class, draft questions and review changes with Evo.',
    rows: [
      ['Ask Evo', 'Ask about class performance or live exam progress using your existing access permissions.'],
      ['Exam changes', 'Request a timing change in plain language and confirm the proposal before it takes effect.'],
      ['Question drafting', 'Refine generated questions in a conversation and keep only the drafts you approve.'],
      ['Model selection', 'Use platform models or connect your institution’s provider account or self-hosted model.'],
      ['AI access and credits', 'Manage optional AI features and allocate credits across the institution.'],
    ],
  },
  {
    id: 'seating', title: 'Campus operations', screen: 'lab-seating',
    benefit: 'Coordinate courses, lab schedules and seating across departments.',
    rows: [
      ['Users and permissions', 'Import student and staff accounts and assign roles for teaching, management and administration.'],
      ['Academic structure', 'Organise departments, semesters, batches and courses.'],
      ['Labs and seating', 'Draw lab layouts, assign seats, print seating lists and check shared lab schedules.'],
      ['Resources and assignments', 'Share materials, collect files, links or essays and grade coursework against a rubric.'],
      ['Cloud or campus hosting', 'Choose managed cloud hosting or deploy on university servers, with local AI models for full isolation.'],
    ],
  },
];

function Artwork({ group }) {
  if (group.id === 'before') {
    return <div className="catalogue-stack">{['Data structures', 'Operating systems', 'Database systems'].map(name =>
      <span key={name}><Icon name="bookOpen" size={17} />{name}<Icon name="layers" size={15} /></span>)}</div>;
  }
  if (group.id === 'security') {
    return <div className="catalogue-lock"><Icon name="shieldCheck" size={52} /><b>Safe Exam Browser</b><span>Connected</span></div>;
  }
  if (group.id === 'mastery') {
    return <div className="catalogue-trend">
      <span>Score trend</span>
      <svg viewBox="0 0 260 100" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path pathLength="1" d="M10 83L58 56L106 66L154 29L202 40L250 10" />
        {[[10,83],[58,56],[106,66],[154,29],[202,40],[250,10]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" fill="var(--card)" />)}
      </svg>
    </div>;
  }
  if (group.id === 'seating') {
    return <div className="catalogue-lab"><span>Lab seating</span><div>{Array.from({length: 24}, (_, i) => <i key={i} style={{ '--seat': i }} />)}</div></div>;
  }
  return <FeatureIllustration name={group.visual || group.id} />;
}

const icons = ['graduation', 'chart', 'bookOpen', 'layers', 'code', 'shieldCheck', 'edit', 'bolt', 'users'];
const featureCount = groups.reduce((sum, item) => sum + item.rows.length, 0);

function CatalogueDialog({ group, dismiss }) {
  const dialog = useRef(null);
  const [search, setSearch] = useState('');
  const [zoom, setZoom] = useState(false);
  const query = search.trim().toLowerCase();
  const results = (group ? [group] : groups).map(item => ({
    ...item,
    rows: item.title.toLowerCase().includes(query) ? item.rows :
      item.rows.filter(row => row.join(' ').toLowerCase().includes(query)),
  })).filter(item => item.rows.length);

  useLayoutEffect(() => {
    const modal = dialog.current;
    const opener = document.activeElement;
    const position = window.scrollY;
    modal.showModal();
    if (!group) modal.querySelector('input').focus({ preventScroll: true });
    return () => {
      modal.close();
      opener?.focus({ preventScroll: true });
      window.scrollTo({ top: position, behavior: 'instant' });
    };
  }, [group]);

  return (
    <dialog ref={dialog} className="catalogue-dialog" aria-labelledby="feature-title"
      onKeyDown={event => {
        if (event.key === 'Escape') {
          event.preventDefault();
          dismiss();
        }
      }}
      onCancel={dismiss} onClick={event => { if (event.target === dialog.current) dismiss(); }}>
      <div className="catalogue-sheet">
        <header>
          <div>
            <p className="rg-mono">Feature catalogue</p>
            <h3 id="feature-title">{group?.title || 'All features'}</h3>
          </div>
          <button aria-label="Close catalogue" onClick={dismiss}>×</button>
        </header>
        {!group && <label><Icon name="search" size={18} />
          <input type="search" value={search} placeholder={`Search all ${featureCount} features`} aria-label="Search features"
            onChange={event => { setSearch(event.target.value); dialog.current.querySelector('.catalogue-results').scrollTop = 0; }} />
        </label>}
        <div className={'catalogue-results' + (group ? ' with-screen' : '')}>
          {group && <figure>
            <div className={'catalogue-image' + (zoom ? ' zoomed' : '')}>
              <img src={'/product/' + group.screen + '.webp'} alt={group.title + ' product screen'} />
            </div>
            <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
              <Icon name="search" size={16} />{zoom ? 'Fit screen' : 'Enlarge screen'}
            </button>
          </figure>}
          <div>
            {results.map(item => <section key={item.id}>
              {!group && <h4>{item.title}</h4>}
              {item.rows.map(([label, detail]) => <div className="feature-description" key={label}>
                <Icon name="checkCircle" size={17} /><div><b>{label}</b><p>{detail}</p></div>
              </div>)}
            </section>)}
            {!results.length && <p role="status">No matching features. Try another search.</p>}
            <small>Some features require your institution to enable them.</small>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function FeatureCatalogue() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(null);
  const current = groups[active];

  useEffect(() => {
    function followHash() {
      const index = groups.findIndex(item => '#' + item.id === window.location.hash);
      if (index >= 0) setActive(index);
    }
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);

  return (
    <section id="features" className="catalogue exhibit" aria-labelledby="catalogue-heading">
      <div className="rg-wrap" id="platform">
        <div className="catalogue-head">
          <div>
            <p className="rg-mono">Feature catalogue</p>
            <h2 id="catalogue-heading">Explore the <em>toolkit.</em></h2>
          </div>
          <button className="catalogue-search" onClick={() => setSelected('all')}>
            <Icon name="search" size={17} /> Search all {featureCount} features
          </button>
        </div>
        <div className="catalogue-layout">
          <div className="catalogue-card">
            <div key={current.id} className="catalogue-preview">
              <div className="catalogue-art" aria-hidden="true"><Artwork group={current} /></div>
              <h3>{current.title}</h3>
              <p>{current.benefit}</p>
              <button onClick={() => setSelected(current)}>Explore features <Icon name="arrowRight" size={16} /></button>
            </div>
          </div>
          <div className="catalogue-index">
            {groups.map((group, index) => (
              <button id={group.id} className="catalogue-row" key={group.id}
                aria-haspopup="dialog" data-active={active === index}
                onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(index); }}
                onFocus={() => setActive(index)}
                onClick={() => { setActive(index); setSelected(group); }}>
                <Icon name={icons[index]} size={21} />
                <span>{group.title}</span>
                <Icon name="arrowUpRight" size={18} />
              </button>
            ))}
          </div>
        </div>
      </div>
      {selected && <CatalogueDialog group={selected === 'all' ? null : selected} dismiss={() => setSelected(null)} />}
    </section>
  );
}
