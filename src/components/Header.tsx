import { useState } from 'react';
import { ArrowUpRight, Menu, Phone, Sparkles, X } from 'lucide-react';
import { business } from '../data/business';
import { track } from '../lib/quote';

export function Brand({ light = false }: { light?: boolean }) {
  return <a href="#home" className={`brand ${light ? 'brand-light' : ''}`} aria-label="McLean Windows home">
    <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /><i /></span>
    <span className="brand-type">McLean<span>WINDOWS</span></span>
  </a>;
}

export default function Header({ onQuote }: { onQuote: () => void }) {
  const [menu, setMenu] = useState(false);
  const links = [['Our services', '#services'], ['Why McLean', '#about'], ['Reviews', '#reviews'], ['FAQs', '#faq']];
  return <>
    <div className="announcement"><Sparkles size={14} /><span>A little care. A whole lot of clarity.</span><span className="announcement-location">Streatham Hill, London</span></div>
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <div className="header-actions"><a className="header-phone" href={`tel:${business.phoneHref}`} onClick={() => track('call_click', { placement: 'header' })}><Phone size={17} /><span>{business.phone}</span></a><button className="button button-orange header-quote" onClick={onQuote}>Get a quote <ArrowUpRight size={17} /></button></div>
        <button className="menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
      {menu && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}<ArrowUpRight size={17} /></a>)}<button className="button button-orange" onClick={() => { setMenu(false); onQuote(); }}>Get a quote <ArrowUpRight size={17} /></button></nav>}
    </header>
  </>;
}
