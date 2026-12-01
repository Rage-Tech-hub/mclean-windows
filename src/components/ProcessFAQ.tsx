import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, MessageSquareText, Phone, Sparkles } from 'lucide-react';
import { business, faqs } from '../data/business';
import { track } from '../lib/quote';

export default function ProcessFAQ({ onQuote }: { onQuote: () => void }) {
  const [open, setOpen] = useState<number | null>(0);
  return <>
    <section className="process section" aria-labelledby="process-title"><div className="container"><div className="center-heading"><div className="eyebrow"><span /> SIMPLE FROM THE START</div><h2 id="process-title">Three steps to a clearer view.</h2><p>No complicated process. Just tell us what you need.</p></div><div className="process-grid">
      <div className="process-step"><span className="step-number">01</span><div className="step-icon"><MessageSquareText size={26} /></div><h3>Tell us about your windows</h3><p>Share your postcode and what you’d like cleaned. A few details are all we need to start.</p></div>
      <div className="process-step"><span className="step-number">02</span><div className="step-icon"><Check size={27} /></div><h3>Let’s talk through the details</h3><p>We’ll confirm coverage, discuss the work and talk through a quote before you decide.</p></div>
      <div className="process-step"><span className="step-number">03</span><div className="step-icon"><Sparkles size={27} /></div><h3>Let the light back in</h3><p>Agree a suitable time with the team, then leave the window cleaning to us.</p></div>
    </div><button className="button button-orange" onClick={onQuote}>Let’s get started <ArrowUpRight size={18} /></button></div></section>
    <section className="faq section" id="faq" aria-labelledby="faq-title"><div className="container faq-grid"><div className="faq-intro"><div className="eyebrow"><span /> GOOD TO KNOW</div><h2 id="faq-title">A few things<br />you might ask.</h2><p>Still have a question? We’re happy to talk it through.</p><a className="text-link" href={`tel:${business.phoneHref}`} onClick={() => track('call_click', { placement: 'faq' })}><Phone size={17} /> Call {business.phone}</a></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${open === index ? 'is-open' : ''}`} key={faq.question}><h3><button aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}>{faq.question}<ChevronDown size={20} /></button></h3><div id={`faq-answer-${index}`} className="faq-answer" hidden={open !== index}><p>{faq.answer}</p></div></div>)}</div></div></section>
  </>;
}
