import { ArrowUpRight, Quote, Star, ThumbsUp } from 'lucide-react';
import { business } from '../data/business';

export default function Reviews() {
  return <section className="reviews section" id="reviews" aria-labelledby="reviews-title"><div className="container reviews-grid">
    <div className="reviews-intro"><div className="eyebrow"><span /> A LITTLE LOCAL LOVE</div><h2 id="reviews-title">Good words.<br />From real neighbours.</h2><p>It means a lot to hear from the people<br className="desktop-break" /> whose windows we’ve cleaned.</p><a className="review-platform" href={business.source} target="_blank" rel="noreferrer"><ThumbsUp size={21} /><span><strong>11 recommendations</strong><small>On Nextdoor · not an aggregate rating</small></span><ArrowUpRight size={19} /></a></div>
    <div className="review-card"><Quote className="quote-mark" size={48} strokeWidth={1.2} /><div className="review-stars" aria-label="5-star review">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} fill="currentColor" />)}</div><blockquote>“McLean Windows has been a lovely surprise: reliable, professional and extremely effective, and very nice people. I couldn’t recommend it more as our windows are now perfectly clean! Great work!”</blockquote><div className="review-author"><span className="author-avatar">F</span><span><strong>F. T.</strong><small>Nextdoor neighbour · 2 February 2024</small></span><a href={business.source} target="_blank" rel="noreferrer" aria-label="Read the original review on Nextdoor"><ArrowUpRight size={21} /></a></div><div className="review-source">Real public review · reproduced with attribution</div></div>
  </div></section>;
}
