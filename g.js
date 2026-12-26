"use strict";

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

function closeMenu() {
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
  siteNav?.classList.remove('open');
}

menuToggle?.addEventListener('click', () => {
  const opening = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(opening));
  menuToggle.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  siteNav.classList.toggle('open', opening);
});
siteNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => {
  if (siteNav?.classList.contains('open') && !event.target.closest('.nav-wrap')) closeMenu();
});

const form = document.querySelector('#project-search-form');
const input = document.querySelector('#project-query');
const status = document.querySelector('#ai-status');
const clearButton = document.querySelector('#clear-search');
const cards = [...document.querySelectorAll('.project-card')];
const projectTexts = cards.map(card => {
  const title = card.querySelector('h3')?.textContent ?? '';
  return `${title}. ${title}. ${card.querySelector('.project-body')?.textContent ?? ''}`.replace(/\s+/g, ' ').trim();
});
const stopwords = new Set(['a','an','and','are','for','in','is','me','my','of','on','or','the','to','with','work','project','projects','show','find','want']);
let extractorPromise;

async function withTimeout(task, milliseconds = 35000) {
  let timer;
  try {
    return await Promise.race([
      task,
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('AI timed out')), milliseconds); })
    ]);
  } finally {
    clearTimeout(timer);
  }
}

function tokens(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter(word => word.length > 1 && !stopwords.has(word));
}

function keywordScores(query) {
  const terms = tokens(query);
  return projectTexts.map(text => {
    const haystack = text.toLowerCase();
    return terms.reduce((score, term) => score + (haystack.includes(term) ? 1 : 0), 0);
  });
}

function dot(a, b, dimension) {
  let result = 0;
  for (let index = 0; index < dimension; index++) result += a[index] * b[index];
  return result;
}

async function semanticScores(query, texts) {
  if (!extractorPromise) {
    extractorPromise = import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2')
      .then(({ pipeline }) => pipeline('feature-extraction', 'onnx-community/all-MiniLM-L6-v2-ONNX', { dtype: 'q8' }));
  }
  const extractor = await extractorPromise;
  const result = await extractor([query, ...texts], { pooling: 'mean', normalize: true });
  const values = result.data;
  const dimension = result.dims.at(-1);
  if (!values || !dimension || result.dims[0] !== texts.length + 1) throw new Error('Unexpected model output');
  const queryVector = values.slice(0, dimension);
  return texts.map((_, index) => dot(queryVector, values.subarray((index + 1) * dimension, (index + 2) * dimension), dimension));
}

function showAll() {
  cards.forEach(card => { card.hidden = false; card.style.order = ''; });
  clearButton.hidden = true;
  status.textContent = 'All projects are shown below.';
}

function showMatches(scores, mode) {
  const ranking = cards.map((_, index) => ({ index, score: scores[index] }))
    .sort((a, b) => b.score - a.score || a.index - b.index);
  if (mode === 'keyword' && ranking[0].score === 0) {
    showAll();
    status.textContent = 'No keyword matches found. All projects are shown.';
    return;
  }
  const chosen = new Set(ranking.slice(0, 3).filter(item => mode === 'ai' || item.score > 0).map(item => item.index));
  cards.forEach((card, index) => {
    card.hidden = !chosen.has(index);
    card.style.order = String(ranking.findIndex(item => item.index === index));
  });
  clearButton.hidden = false;
  status.textContent = mode === 'ai'
    ? `Showing ${chosen.size} AI-matched projects. Your search ran in this browser.`
    : `Showing ${chosen.size} keyword matches. The AI model was unavailable.`;
}

form?.addEventListener('submit', async event => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query) { showAll(); input.focus(); return; }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  status.textContent = 'Loading the in-browser AI model and matching projects…';
  try {
    const scores = await withTimeout(semanticScores(query, projectTexts));
    showMatches(scores, 'ai');
  } catch (error) {
    console.warn('AI project search unavailable:', error);
    if (error.message !== 'AI timed out') extractorPromise = undefined;
    showMatches(keywordScores(query), 'keyword');
  } finally {
    submit.disabled = false;
    form.removeAttribute('aria-busy');
  }
});

document.querySelectorAll('[data-query]').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.dataset.query;
    form.requestSubmit();
  });
});

clearButton?.addEventListener('click', () => { input.value = ''; showAll(); input.focus(); });

const answerBank = [
  {
    question: 'What did Kumar Shivam do at Indev Consultancy as a Technology Intern?',
    answer: 'From 16 July to 18 November 2026, I contributed to healthcare applications at Indev Consultancy for Bhutan’s Royal Centre for Disease Control. Across the NRVSIS and VBD & Zoonotic applications, my internship covered dashboards, case management, sample collection, laboratory workflows, validation, reporting, and database queries.'
  },
  {
    question: 'Which healthcare applications did Kumar Shivam work on?',
    answer: 'I worked on two separate applications: the National Respiratory Virus Surveillance Information System (NRVSIS) and the VBD & Zoonotic Disease Surveillance System. Their public login pages are linked in the project cards below.'
  },
  {
    question: 'Which programming languages, frameworks, databases and tools did he use?',
    answer: 'My internship stack included Python, FastAPI, React, MySQL, PostgreSQL, and REST APIs. My portfolio projects also use JavaScript, PHP, Flask, scikit-learn, pandas, and Tableau.'
  },
  {
    question: 'What machine learning project did he build?',
    answer: 'The Career Path Prediction System uses Random Forest to recommend career paths from skills and academic details. It includes SQL backed user profiles and prediction history, plus resume analysis.'
  },
  {
    question: 'What data visualization work has he done?',
    answer: 'For an Electric Vehicle Data Analysis project, I studied EV performance and adoption trends in Python and built interactive Tableau dashboards.'
  },
  {
    question: 'What full stack or web applications has he built?',
    answer: 'My public web work includes Campus Scale, a college admission portal; a QR Code Generator; and Smart Library Borrowing, a PHP and MySQL borrowing system. Links are in the project cards below.'
  },
  {
    question: 'What is his education?',
    answer: 'I earned a B.Tech in Computer Science and Engineering from ITS Engineering College in 2026 and previously completed a diploma in Mechanical Engineering at Government Polytechnic Sitamarhi.'
  },
  {
    question: 'How can I contact Kumar Shivam or download his resume?',
    answer: 'Use the Contact section to email me, connect on LinkedIn, visit GitHub, or download my résumé.'
  },
  {
    question: 'Tell me about Kumar Shivam and his background.',
    answer: 'I am Kumar Shivam, a full stack developer interested in AI and machine learning. I completed a B.Tech in Computer Science and Engineering and contributed to two healthcare surveillance applications during my Technology Internship at Indev Consultancy.'
  },
  {
    question: 'What are Kumar Shivam’s strongest or featured projects?',
    answer: 'Featured work includes two separate healthcare applications from my Indev internship, a Career Path Prediction System, Electric Vehicle Data Analysis, Campus Scale, QR Code Generator, and Smart Library Borrowing. Each project is described and linked where a public page is available.'
  },
  {
    question: 'Is Kumar Shivam suitable for a full stack developer role?',
    answer: 'My documented experience covers React and JavaScript interfaces, Python and FastAPI backend work, REST APIs, MySQL and PostgreSQL, plus deployed web projects using PHP and MySQL. A recruiter can compare those examples with the role requirements; I cannot claim experience beyond what is documented here.'
  },
  {
    question: 'What certifications and achievements does Kumar Shivam have?',
    answer: 'My portfolio links to a 10th place InnoCodeathon result, a DSA using C++ certificate, and an AutoCAD internship certificate. You can open the linked documents in the Education & recognition section.'
  }
];

const askForm = document.querySelector('#ask-form');
const askInput = document.querySelector('#ask-query');
const askStatus = document.querySelector('#ask-status');
const askAnswer = document.querySelector('#ask-answer');

askForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const query = askInput.value.trim();
  if (!query) { askInput.focus(); return; }
  const submit = askForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  askForm.setAttribute('aria-busy', 'true');
  askAnswer.hidden = true;
  askStatus.textContent = 'Finding the closest verified answer in this browser…';
  let scores;
  let mode = 'AI';
  try {
    scores = await withTimeout(semanticScores(query, answerBank.map(item => item.question)));
  } catch (error) {
    console.warn('AI answer finder unavailable:', error);
    if (error.message !== 'AI timed out') extractorPromise = undefined;
    mode = 'keyword';
    const terms = tokens(query);
    scores = answerBank.map(item => terms.reduce((score, term) => score + (item.question.toLowerCase().includes(term) ? 1 : 0), 0));
  } finally {
    submit.disabled = false;
    askForm.removeAttribute('aria-busy');
  }
  const best = scores.map((score, index) => ({ score, index })).sort((a, b) => b.score - a.score)[0];
  if ((mode === 'AI' && best.score < 0.25) || (mode === 'keyword' && best.score === 0)) {
    askStatus.textContent = 'I do not have a verified answer to that question. Please contact me directly.';
    return;
  }
  askAnswer.textContent = answerBank[best.index].answer;
  askAnswer.hidden = false;
  askStatus.textContent = mode === 'AI' ? 'Closest answer from verified portfolio facts:' : 'Closest keyword answer; AI model unavailable:';
});
