import { useCallback, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Reviews from './components/Reviews';
import ProcessFAQ from './components/ProcessFAQ';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import ResearchPanel from './components/ResearchPanel';
import { track } from './lib/quote';

export default function App() {
  const [modal, setModal] = useState<'quote' | 'research' | null>(null);
  const [service, setService] = useState<string | undefined>();
  const [researchTab, setResearchTab] = useState(0);
  const openQuote = useCallback((selected?: string) => { setService(selected); setModal('quote'); track('quote_open', { service: selected || 'unspecified' }); }, []);
  const openResearch = useCallback((tab = 0) => { setResearchTab(tab); setModal('research'); track('research_open', { tab: String(tab) }); }, []);
  const closeModal = useCallback(() => setModal(null), []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header onQuote={() => openQuote()} />
    <main id="main"><Hero onQuote={() => openQuote()} /><Services onQuote={openQuote} /><About onQuote={() => openQuote()} /><Reviews /><ProcessFAQ onQuote={() => openQuote()} /></main>
    <Footer onQuote={() => openQuote()} onResearch={openResearch} />
    {modal === 'quote' && <QuoteModal onClose={closeModal} initialService={service} />}
    {modal === 'research' && <ResearchPanel onClose={closeModal} initialTab={researchTab} />}
  </>;
}
