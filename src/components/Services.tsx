import { ArrowRight, ArrowUpRight, CalendarDays, Droplets, ScanLine } from 'lucide-react';
import { services } from '../data/business';

const icons = { window: ScanLine, droplet: Droplets, calendar: CalendarDays };

export default function Services({ onQuote }: { onQuote: (service?: string) => void }) {
  return <section className="services section" id="services" aria-labelledby="services-title"><div className="container">
    <div className="section-heading"><div><div className="eyebrow"><span /> A LITTLE CARE GOES A LONG WAY</div><h2 id="services-title">Clean windows.<br />Without the hassle.</h2></div><p>From everyday smudges to hard-to-reach glass,<br className="desktop-break" /> let’s find the right clean for your windows.</p></div>
    <div className="service-grid">{services.map((service, index) => {
      const Icon = icons[service.icon as keyof typeof icons];
      return <article className="service-card" key={service.id}>
        <div className="service-image"><img src={service.image} alt={service.alt} loading="lazy" /><span className="service-number">0{index + 1}</span><span className="service-icon"><Icon size={22} strokeWidth={1.6} /></span></div>
        <div className="service-body"><div className="service-tag">{service.tag}</div><h3>{service.title}</h3><p>{service.description}</p><button className="text-link" onClick={() => onQuote(service.title)}>{index === 2 ? 'Ask about your options' : 'Ask about this service'} <ArrowUpRight size={18} /></button></div>
      </article>;
    })}</div>
    <div className="services-note"><span>Not sure what your windows need? That’s what we’re here for.</span><button onClick={() => onQuote()}>Let’s talk <ArrowRight size={17} /></button></div>
  </div></section>;
}
