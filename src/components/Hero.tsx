import { ArrowDown, ArrowUpRight, Check, HeartHandshake, MapPin, Phone, Sparkles, Star, ThumbsUp, Waves } from 'lucide-react';
import { business, photos } from '../data/business';
import { track } from '../lib/quote';

export default function Hero({ onQuote }: { onQuote: () => void }) {
  return <>
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-inner">
          <div className="eyebrow hero-eyebrow"><span className="live-dot" /> YOUR LOCAL LONDON WINDOW CLEANERS</div>
          <h1 id="hero-title">A clearer view.<br /><span>A brighter home.</span></h1>
          <p className="hero-description">Window cleaning with a personal touch. A husband-and-wife team bringing a little more light to homes in London.</p>
          <div className="hero-actions"><button className="button button-orange button-large" onClick={onQuote}>Get my quote <ArrowUpRight size={20} /></button><a className="hero-phone" href={`tel:${business.phoneHref}`} onClick={() => track('call_click', { placement: 'hero' })}><Phone size={18} />{business.phone}</a></div>
          <div className="hero-reassurance"><Check size={15} /> A friendly chat. A quote for your windows.</div>
          <a className="hero-proof" href={business.source} target="_blank" rel="noreferrer" title={`[VERIFIED: ${business.source}]`}>
            <span className="proof-icon"><ThumbsUp size={22} /></span>
            <span><span className="proof-stars" aria-label="A 5-star review by F. T.">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill="currentColor" />)}<span>5-star neighbour review</span></span><span className="proof-caption">11 recommendations on <strong>Nextdoor</strong></span></span>
            <ArrowUpRight size={17} className="proof-arrow" />
          </a>
        </div>
        <div className="hero-window-outline" aria-hidden="true"><i /><i /><i /><i /></div>
      </div>
      <div className="hero-photo">
        <img src={photos.hero} alt="Illustrative stock photo of a professional cleaner washing a large window in a bright room" fetchPriority="high" />
        <div className="photo-location"><MapPin size={14} /> STREATHAM HILL · LONDON</div>
        <div className="hero-photo-card"><span className="sparkle-badge"><Sparkles size={29} strokeWidth={1.6} /></span><div><strong>Small team. Big difference.</strong><span>A personal touch, from start to shine.</span></div></div>
        <span className="photo-disclosure">Illustrative photography · not the McLean team</span>
      </div>
    </section>
    <div className="trust-strip"><div className="container trust-grid">
      <div><HeartHandshake /><span><strong>Husband & wife team</strong><small>People you can talk to</small></span></div>
      <div><Sparkles /><span><strong>Care in every detail</strong><small>A personal approach to cleaning</small></span></div>
      <div><Waves /><span><strong>Traditional & reach & wash</strong><small>The right approach for your windows</small></span></div>
      <div><MapPin /><span><strong>Local to Streatham Hill</strong><small>London window cleaning</small></span></div>
    </div></div>
    <a className="skip-to-services" href="#services" aria-label="Explore our window cleaning services"><ArrowDown size={18} /></a>
  </>;
}
