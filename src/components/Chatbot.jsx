import { useEffect, useRef, useState } from 'react';
import { Bot, Send, X } from 'lucide-react';
import VoiceControls from './VoiceControls.jsx';

const suggestions = [
  'Tell me about Kumar Shivam.',
  'Explain his internship experience.',
  'What are his technical skills.',
  'What technologies has he worked with?',
  'What are his strongest projects?',
  'Is he suitable for a Full Stack Developer position?',
  'How can I contact him?'
];
const initial = [{ role:'assistant', content:'Hi, I’m the portfolio assistant. Ask about Kumar’s documented experience, projects, skills or education.', mode:'intro' }];
const stopwords = new Set(['a','about','all','an','and','are','can','do','does','for','he','his','i','in','is','kumar','me','my','of','on','or','shivam','the','to','what','which','who','with','you']);

function readSession() {
  try { const saved = JSON.parse(sessionStorage.getItem('portfolio-chat-history') || 'null'); return Array.isArray(saved) ? saved.slice(-12) : initial; }
  catch { return initial; }
}
function tokenize(value) { return (value.toLowerCase().match(/[a-z0-9]+/g) || []).filter(word => word.length > 1 && !stopwords.has(word)); }

async function localAnswer(question) {
  const response = await fetch(`${import.meta.env.BASE_URL}chat-knowledge.json`);
  if (!response.ok) throw new Error('Knowledge base unavailable');
  const knowledge = await response.json();
  const terms = new Set(tokenize(question.replace(/fullstack/gi,'full stack').replace(/\bML\b/gi,'machine learning')));
  const scores = knowledge.entries.map(entry => {
    const topic = new Set(tokenize(entry.topics.join(' ')));
    const content = new Set(tokenize(entry.text));
    return { entry, score:[...terms].reduce((score,term) => score + (topic.has(term) ? 3 : 0) + (content.has(term) ? 1 : 0), 0) };
  }).sort((a,b) => b.score-a.score);
  if (!scores[0]?.score) return { answer:'I do not have verified information to answer that. Please contact Kumar directly for details.', mode:'unknown', sources:[] };
  return { answer:scores[0].entry.text, mode:'fallback', sources:[scores[0].entry.id] };
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(readSession);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null), endRef = useRef(null), triggerRef = useRef(null);
  useEffect(() => { sessionStorage.setItem('portfolio-chat-history', JSON.stringify(messages.slice(-12))); }, [messages]);
  useEffect(() => { if (open) { inputRef.current?.focus(); endRef.current?.scrollIntoView({ block:'end' }); } }, [open, messages]);
  useEffect(() => { const onKey = event => { if (event.key === 'Escape' && open) { setOpen(false); triggerRef.current?.focus(); } }; document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey); }, [open]);
  async function ask(question) {
    const text = question.trim();
    if (!text || busy || text.length > 600) return;
    setInput(''); setError(''); setBusy(true);
    const history = messages.filter(item => item.mode !== 'intro').slice(-8).map(({ role, content }) => ({ role, content: content.slice(0,1200) }));
    setMessages(current => [...current, { role:'user', content:text }]);
    let result;
    try {
      const endpoint = import.meta.env.VITE_CHAT_API_URL?.trim();
      if (!endpoint) throw new Error('AI service is not configured');
      const response = await fetch(`${endpoint.replace(/\/$/,'')}/api/chat`, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ message:text, history }), signal:AbortSignal.timeout(90000) });
      if (!response.ok) throw new Error(response.status === 429 ? 'The assistant is busy. Please wait a minute.' : 'AI service unavailable');
      result = await response.json();
      if (typeof result.answer !== 'string') throw new Error('Invalid assistant response');
    } catch (failure) {
      setError(failure.message === 'The assistant is busy. Please wait a minute.' ? failure.message : 'AI service unavailable. Showing a verified portfolio fact instead.');
      try { result = await localAnswer(text); }
      catch { result = { answer:'The assistant is temporarily unavailable. Please use the contact links to ask Kumar directly.', mode:'unknown', sources:[] }; }
    }
    setMessages(current => [...current, { role:'assistant', content:result.answer, mode:result.mode, sources:result.sources }]);
    setBusy(false);
  }
  return <div className="chat-widget"><button id="chat-open" ref={triggerRef} className="chat-float" type="button" aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'} aria-expanded={open} aria-controls="chat-panel" onClick={() => setOpen(!open)}><Bot size={21}/><span>{open ? 'Close chat' : 'Ask AI'}</span></button>{open && <section id="chat-panel" className="chat-panel" aria-label="Portfolio assistant"><header className="chat-header"><span className="chat-avatar"><Bot size={20}/></span><div><strong>Ask about Kumar</strong><small>Verified portfolio facts</small></div><button type="button" onClick={() => { setOpen(false); triggerRef.current?.focus(); }} aria-label="Close chat"><X size={19}/></button></header><div className="chat-messages" aria-live="polite">{messages.map((item,index) => <div className={`chat-message ${item.role}`} key={index}><p>{item.content}</p>{item.role === 'assistant' && item.mode !== 'intro' && <small>{item.mode === 'ai' ? 'AI answer · grounded in portfolio facts' : item.mode === 'fallback' ? 'Verified fact · AI unavailable' : 'No verified answer'}</small>}</div>)}{busy && <div className="chat-message assistant"><p className="typing" aria-label="Assistant is typing"><i/><i/><i/></p></div>}<div ref={endRef}/></div>{messages.length < 3 && <div className="chat-suggestions">{suggestions.map(question => <button type="button" key={question} onClick={() => ask(question)}>{question}</button>)}</div>}{error && <p className="chat-error" role="status">{error}</p>}<VoiceControls busy={busy} onTranscript={text => { setInput(text); inputRef.current?.focus(); }} reply={messages.filter(item => item.role === 'assistant' && item.mode !== 'intro').at(-1)?.content}/><form className="chat-compose" onSubmit={event => { event.preventDefault(); ask(input); }}><label className="sr-only" htmlFor="chat-input">Ask a question</label><input id="chat-input" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} maxLength={600} placeholder="Ask about projects, skills…" disabled={busy}/><button type="submit" disabled={busy || !input.trim()} aria-label="Send message"><Send size={18}/></button></form><p className="chat-note">Answers use documented portfolio information. For anything else, contact Kumar.</p></section>}</div>;
}

