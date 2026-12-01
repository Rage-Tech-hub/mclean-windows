import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { business } from '../data/business';
import { track } from '../lib/quote';
import { Brand } from './Header';

export default function Footer({ onQuote, onResearch }: { onQuote: () => void; onResearch: (tab?: number) => void }) {
  return <>
    <section className="final-cta"><div className="container final-cta-inner"><div><div className="eyebrow"><span /> YOUR NEXT CLEAR VIEW STARTS HERE</div><h2>Let’s make your windows shine.</h2><p>A friendly, local team. A little more light in your day.</p></div><button className="button button-navy button-large" onClick={onQuote}>Get my quote <ArrowUpRight size={21} /></button><div className="cta-window" aria-hidden="true"><i /><i /><i /><i /></div></div></section>
    <footer className="footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><Brand light /><p>Window cleaning with a personal touch.<br />Streatham Hill, London.</p><span className="footer-small">Husband-and-wife window cleaning duo.</span></div><div><h3>Say hello</h3><a href={`tel:${business.phoneHref}`} onClick={() => track('call_click', { placement: 'footer' })}><Phone size={16} />{business.phone}</a><a href={`mailto:${business.email}`} onClick={() => track('email_click', { placement: 'footer' })}><Mail size={16} />{business.email}</a></div><div><h3>Find us</h3><p><MapPin size={17} />Streatham Hill, London<br />SW2 4TJ</p><a href={business.source} target="_blank" rel="noreferrer">View our Nextdoor profile <ArrowUpRight size={15} /></a></div><div><h3>Listed hours</h3><p>Monday <span>07:00–15:00</span><br />Tuesday & Thursday <span>07:00–17:00</span></p><small>Other days not confirmed. Please call.</small></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} McLean Windows. A clearer view.</span><div><button onClick={() => onResearch(0)}>Research & launch notes</button><span>·</span><button onClick={() => onResearch(3)}>Photo credits & disclosures</button></div><a href="#home">Back to top ↑</a></div></div></footer>
    <div className="mobile-cta"><a href={`tel:${business.phoneHref}`} onClick={() => track('call_click', { placement: 'sticky_mobile' })}><Phone size={18} /> Call us</a><button onClick={onQuote}>Get a quote <ArrowUpRight size={18} /></button></div>
  </>;
}
