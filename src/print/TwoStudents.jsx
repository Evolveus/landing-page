import "./two-students.css";

/* Personalisation in one picture: two students, one score, two different
   next steps (deck slide 11). Made-up figures, so it says "Example". */
const STUDENTS = [
  { name: "Student A", topics: [["Trees", 90], ["Graphs", 40], ["Sorting", 86]] },
  { name: "Student B", topics: [["Trees", 45], ["Graphs", 91], ["Sorting", 80]] },
];

const weakest = (topics) => topics.reduce((a, b) => (b[1] < a[1] ? b : a));
const average = (topics) => Math.round(topics.reduce((sum, [, n]) => sum + n, 0) / topics.length);

export default function TwoStudents() {
  return (
    <figure className="ts">
      {STUDENTS.map((s) => (
        <div className="ts-card" key={s.name}>
          <div className="ts-head">
            <span>{s.name}</span>
            <b>{average(s.topics)}%</b>
          </div>
          {s.topics.map(([topic, n]) => (
            <div className="ts-row" key={topic}>
              <span>{topic}</span>
              <i className={topic === weakest(s.topics)[0] ? "ts-weak" : ""} style={{ width: `${n}%` }} />
              <em>{n}%</em>
            </div>
          ))}
          <p className="ts-next">Practise next: {weakest(s.topics)[0]}</p>
        </div>
      ))}
      <figcaption>Example</figcaption>
    </figure>
  );
}
