"use strict";

const assistantMount = document.querySelector('#assistant-mount');
const existingAnswerFinder = document.querySelector('.ask-panel');
if (assistantMount && existingAnswerFinder) assistantMount.append(existingAnswerFinder);

const floatButton = document.querySelector('#chat-float');
floatButton?.addEventListener('click', () => {
  document.querySelector('#assistant')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.querySelector('#ask-query')?.focus({ preventScroll: true }), 450);
});

document.querySelectorAll('[data-ask]').forEach(button => button.addEventListener('click', () => {
  const ask = document.querySelector('#ask-query');
  ask.value = button.dataset.ask;
  document.querySelector('#ask-form')?.requestSubmit();
}));

const typedRole = document.querySelector('#typed-role');
if (typedRole && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const roles = ['AI/ML Enthusiast', 'Backend Developer', 'Data Explorer'];
  let index = 0;
  setInterval(() => {
    index = (index + 1) % roles.length;
    typedRole.classList.add('role-fade');
    setTimeout(() => { typedRole.textContent = roles[index]; typedRole.classList.remove('role-fade'); }, 180);
  }, 4000);
}

const projectCards = [...document.querySelectorAll('.project-card')];
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const filterStatus = document.querySelector('#filter-status');
function selectFilter(button) {
  filterButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  selectFilter(button);
  const category = button.dataset.filter;
  document.querySelector('#project-query').value = '';
  document.querySelector('#clear-search').hidden = true;
  let count = 0;
  projectCards.forEach(card => {
    const visible = category === 'all' || card.dataset.categories.split(' ').includes(category);
    card.hidden = !visible;
    card.style.order = '';
    if (visible) count++;
  });
  filterStatus.textContent = `Showing ${count} ${category === 'all' ? '' : button.textContent.toLowerCase() + ' '}project${count === 1 ? '' : 's'}.`;
  document.querySelector('#ai-status').textContent = 'Choose a category or use the AI project guide.';
}));
document.querySelector('#project-search-form')?.addEventListener('submit', () => selectFilter(filterButtons[0]));
document.querySelector('#clear-search')?.addEventListener('click', () => {
  selectFilter(filterButtons[0]);
  filterStatus.textContent = `Showing all ${projectCards.length} projects.`;
});

const details = [
  { problem: 'Respiratory virus surveillance needs clear, reliable data flows for public health teams.', solution: 'I contributed to this application as part of my internship. Across the two Indev healthcare applications, my work involved dashboards, case management, sample collection, laboratory workflows, validation, reporting, and database queries. My exact contribution to this application is not separately documented.', note: 'The linked page is a restricted employer login. Source code is private.' },
  { problem: 'Vector borne and zoonotic disease surveillance involves connected case and laboratory data.', solution: 'I contributed to this separate application during my Indev internship. The documented work across both applications includes dashboards, case management, sample collection, laboratory workflows, validation, reporting, and database queries. My exact contribution to this application is not separately documented.', note: 'The linked page is a restricted employer login. Source code is private.' },
  { problem: 'Students benefit from career suggestions grounded in their skills and academic information.', solution: 'I built a Random Forest based recommendation system with SQL backed user profiles, prediction history, and resume analysis.' },
  { problem: 'EV performance and adoption data can be difficult to interpret without clear visual summaries.', solution: 'I analyzed data in Python and created Tableau dashboards to show trends around efficiency, adoption, and sustainability.' },
  { problem: 'A college admission process needs a clear portal for applicants.', solution: 'I built and deployed Campus Scale using a JavaScript front end, PHP back end, and MySQL database.' },
  { problem: 'People need a fast way to turn text and URLs into scannable codes.', solution: 'I built a responsive QR code generator with downloadable images using HTML, CSS, and JavaScript.' },
  { problem: 'Students need a way to browse borrowed books and track returns.', solution: 'I built a PHP and MySQL borrowing system that tracks returns, overdue amounts, and simulated payment history.' }
];
const dialog = document.querySelector('#project-dialog');
const dialogContent = document.querySelector('#dialog-content');
const dialogClose = document.querySelector('.dialog-close');
let lastDetailButton;
projectCards.forEach((card, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'detail-button';
  button.textContent = 'View details ↗';
  card.querySelector('.project-body')?.append(button);
  button.addEventListener('click', () => {
    lastDetailButton = button;
    const title = card.querySelector('h3')?.textContent ?? 'Project';
    const summary = card.querySelector('.project-body > p')?.textContent ?? '';
    const tags = [...card.querySelectorAll('.tag-list span')].map(tag => tag.textContent);
    dialogContent.replaceChildren();
    const eyebrow = document.createElement('p'); eyebrow.className = 'section-kicker'; eyebrow.textContent = card.querySelector('.project-type')?.textContent ?? 'PROJECT';
    const heading = document.createElement('h2'); heading.id = 'dialog-title'; heading.textContent = title;
    const description = document.createElement('p'); description.textContent = summary;
    dialogContent.append(eyebrow, heading, description);
    for (const [label, text] of [['The challenge', details[index].problem], ['The approach', details[index].solution]]) {
      const sub = document.createElement('h3'); sub.textContent = label;
      const para = document.createElement('p'); para.textContent = text;
      dialogContent.append(sub, para);
    }
    const tech = document.createElement('div'); tech.className = 'tag-list';
    tags.forEach(tag => { const pill = document.createElement('span'); pill.textContent = tag; tech.append(pill); });
    dialogContent.append(tech);
    if (details[index].note) { const note = document.createElement('p'); note.textContent = details[index].note; dialogContent.append(note); }
    const links = card.querySelectorAll('a[href]');
    links.forEach(link => { const copy = link.cloneNode(true); copy.className = 'project-link'; copy.style.marginRight = '22px'; dialogContent.append(copy); });
    dialog.showModal();
  });
});
dialogClose?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener('close', () => lastDetailButton?.focus());

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
contactForm?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const data = new FormData(contactForm);
  if (data.get('_gotcha')) { contactStatus.textContent = 'Thanks for your message.'; return; }
  const submit = contactForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = 'Sending…';
  contactStatus.textContent = 'Sending your message…';
  try {
    const response = await fetch(contactForm.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(`Contact service returned ${response.status}`);
    contactForm.reset();
    contactStatus.textContent = 'Message sent. Thank you for getting in touch.';
  } catch (error) {
    console.error('Contact form failed:', error);
    contactStatus.textContent = 'The form could not send your message. Please email me directly using the link alongside the form.';
  } finally {
    submit.disabled = false;
    submit.textContent = 'Send message ↗';
  }
});
