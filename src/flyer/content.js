// ─── Flyer copy ───
// The flyer says what Evolveus is: the whole exam, start to finish, with
// Evo as one part of it. What it may claim is in docs/evolveus-context.md
// (§4, §6). The figures and contact details come from the site's content.
// The look follows the LinkedIn carousels (Marketing/Launch/Source/posts).
export const FLYER = {
  headline: ['Every exam,', 'evolved.'],
  sub: 'The exam platform for universities: from the first question to the last report, in one place.',

  stepsLabel: 'One exam, one system',
  steps: [
    { n: '01', title: 'Set the paper', body: 'Shared question banks, 10 question types, and code in seven languages with more easy to add.' },
    { n: '02', title: 'Run the exam', body: 'Safe Exam Browser or the Evolveus kiosk, lab networks only, violation alerts and session replay.' },
    { n: '03', title: 'Grade it', body: 'Objective answers by key, code by test cases, written answers with a mark and a reason.' },
    { n: '04', title: 'Act on it', body: 'Class results, course outcomes and the topic each student should practise next.' },
  ],

  evo: {
    title: 'With Evo, the AI inside',
    body: 'Drafts questions from your notes, asks follow-ups, suggests marks and answers questions about the class. You stay in charge.',
  },
  // One quiet line of what else is there.
  also: ['Courses and materials', "Bloom's and CO tags", 'Excel and QTI import', 'Role-based access', 'Passkeys and 2FA'],

  inUse: 'In use at',
  hosting: 'Runs on our cloud or your campus, with your own AI models if you prefer.',

  cta: {
    kicker: 'Book a walkthrough',
    text: "Bring a paper you've set. We'll run it with your team as a real exam.",
  },
  qr: '/flyer/qr-evolveus.svg',
  // The page title while the flyer is open; print to PDF names the file after it.
  title: 'Evolveus flyer',
  titleDark: 'Evolveus flyer (dark)',
};
