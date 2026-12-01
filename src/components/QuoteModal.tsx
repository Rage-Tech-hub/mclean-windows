import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, Copy, Mail, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { business, services } from '../data/business';
import { clearDraft, copyText, emailHref, emptyQuote, enquiryText, getDraft, saveDraft, track, type QuoteData } from '../lib/quote';
import Modal from './Modal';

export default function QuoteModal({ onClose, initialService }: { onClose: () => void; initialService?: string }) {
  const [data, setData] = useState<QuoteData>(() => ({ ...getDraft(), ...(initialService ? { service: initialService } : {}) }));
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const update = (field: keyof QuoteData, value: string) => { const next = { ...data, [field]: value }; setData(next); saveDraft(next); setError(''); };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) { setError('Please enter a valid phone number with at least 10 digits.'); return; }
    if (data.postcode.trim().replace(/\s/g, '').length < 3) { setError('Please enter your postcode so we can check your area.'); return; }
    setPrepared(true); track('form_submit', { service: data.service, result: 'enquiry_prepared' });
  };
  const copy = async () => { try { await copyText(enquiryText(data)); setCopied(true); track('quote_copied'); } catch { setError('Copy is unavailable in this browser. Please select and copy the enquiry below.'); } };
  return <Modal onClose={onClose} titleId="quote-title"><div className="quote-modal-content">
    <div className="modal-eyebrow"><Sparkles size={17} /> A CLEARER VIEW STARTS HERE</div>
    {!prepared ? <>
      <h2 id="quote-title">Let’s talk windows.</h2><p className="modal-intro">A few details help us understand what you need. No booking is confirmed by this form.</p>
      <form onSubmit={submit} className="quote-form"><div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="e.g. Alex Taylor" required minLength={2} maxLength={80} value={data.name} onChange={e => update('name', e.target.value)} /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="e.g. 07700 900123" required maxLength={24} value={data.phone} onChange={e => update('phone', e.target.value)} /></label></div><div className="form-row"><label>Postcode<input name="postcode" autoComplete="postal-code" placeholder="e.g. SW2 4TJ" required minLength={3} maxLength={12} value={data.postcode} onChange={e => update('postcode', e.target.value.toUpperCase())} /></label><label>What do you need?<select name="service" value={data.service} onChange={e => update('service', e.target.value)}><option>Not sure — please advise</option>{services.map(service => <option key={service.id}>{service.title}</option>)}</select></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button type="submit" className="button button-orange form-submit">Prepare my quote request <ArrowUpRight size={19} /></button><p className="form-disclosure"><Mail size={15} /> We’ll prepare an email for you to review and send. Nothing is sent automatically.</p><div className="form-privacy"><ShieldCheck size={14} /><span>Draft saved only in this browser.</span><button type="button" onClick={() => { clearDraft(); setData({ ...emptyQuote }); }}>Clear details</button></div></form>
      <div className="modal-call">Prefer a friendly chat? <a href={`tel:${business.phoneHref}`} onClick={() => track('call_click', { placement: 'quote_modal' })}><Phone size={15} />{business.phone}</a></div>
    </> : <div className="quote-success"><span className="success-icon"><CheckCircle2 size={34} /></span><h2 id="quote-title">Your enquiry is ready.</h2><p>One last step: send it to McLean Windows using your email app. <strong>Nothing has been sent yet.</strong></p><div className="enquiry-summary"><div><span>Name</span><strong>{data.name}</strong></div><div><span>Postcode</span><strong>{data.postcode}</strong></div><div><span>Service</span><strong>{data.service}</strong></div></div><a className="button button-orange form-submit" href={emailHref(data)} onClick={() => track('email_open', { placement: 'quote_success' })}><Mail size={18} /> Open email app <ArrowUpRight size={18} /></a><button className="button button-outline form-submit" onClick={copy}>{copied ? <Check size={18} /> : <Copy size={18} />}{copied ? 'Enquiry copied' : 'Copy enquiry instead'}</button><p className="copy-address">Send to <a href={`mailto:${business.email}`}>{business.email}</a></p>{error && <p className="form-error" role="alert">{error}</p>}<details className="enquiry-preview"><summary>Preview your enquiry</summary><pre>{enquiryText(data)}</pre></details><button className="text-link" onClick={() => setPrepared(false)}><ArrowLeft size={16} /> Edit my details</button></div>}
  </div></Modal>;
}
