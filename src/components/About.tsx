import { ArrowUpRight, Check, HeartHandshake, MapPin } from 'lucide-react';
import { business, photos } from '../data/business';

export default function About({ onQuote }: { onQuote: () => void }) {
  return <section className="about section" id="about" aria-labelledby="about-title"><div className="container about-grid">
    <div className="about-visual"><img src={photos.home} alt="Illustrative photo of traditional London brick homes with white-framed windows" loading="lazy" /><div className="about-photo-note"><MapPin size={17} /><span>At home in Streatham Hill, London.</span></div><div className="about-stamp"><HeartHandshake size={28} strokeWidth={1.4} /><span>LOCAL PEOPLE.<br />PERSONAL SERVICE.</span></div></div>
    <div className="about-copy"><div className="eyebrow"><span /> A LITTLE ABOUT US</div><h2 id="about-title">Small team.<br />Big on the details.</h2><p>We’re a husband-and-wife window cleaning duo, based in Streatham Hill. We believe a clean window can make a home feel a little brighter.</p><p>We use both traditional and reach-and-wash methods. Tell us about your windows, and let’s talk through what you need.</p><ul className="about-points"><li><Check size={18} /> A husband-and-wife team</li><li><Check size={18} /> Traditional & reach-and-wash cleaning</li><li><Check size={18} /> Based in Streatham Hill, London</li></ul><button className="button button-navy" onClick={onQuote}>Let’s talk about your windows <ArrowUpRight size={18} /></button><a className="source-note" href={business.source} target="_blank" rel="noreferrer">Team details verified on Nextdoor <ArrowUpRight size={12} /></a></div>
  </div></section>;
}
