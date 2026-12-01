import { business } from '../data/business';

export type QuoteData = { name: string; phone: string; postcode: string; service: string };
export const emptyQuote: QuoteData = { name: '', phone: '', postcode: '', service: 'Not sure — please advise' };

export function getDraft(): QuoteData {
  try {
    const data = JSON.parse(localStorage.getItem('mclean-quote-draft') || 'null');
    if (data && typeof data === 'object') {
      return { name: String(data.name || ''), phone: String(data.phone || ''), postcode: String(data.postcode || ''), service: String(data.service || emptyQuote.service) };
    }
  } catch { /* Storage may be unavailable in private browsing. */ }
  return { ...emptyQuote };
}

export function saveDraft(data: QuoteData) {
  try { localStorage.setItem('mclean-quote-draft', JSON.stringify(data)); } catch { /* The form still works without storage. */ }
}

export function clearDraft() {
  try { localStorage.removeItem('mclean-quote-draft'); } catch { /* No stored draft to clear. */ }
}

export function track(event: string, detail: Record<string, string> = {}) {
  const payload = { event, ...detail, page: 'mclean-windows', timestamp: new Date().toISOString() };
  try {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push(payload);
    window.dispatchEvent(new CustomEvent('mclean:analytics', { detail: payload }));
  } catch { /* Tracking must never interrupt an enquiry. */ }
}

export function enquiryText(data: QuoteData) {
  return `Hello McLean Windows,\n\nI'd like to request a window-cleaning quote.\n\nName: ${data.name.trim()}\nPhone: ${data.phone.trim()}\nPostcode: ${data.postcode.trim().toUpperCase()}\nService: ${data.service}\n\nPlease let me know if you cover my area, your availability and what is included in the quote.\n\nThank you,\n${data.name.trim()}`;
}

export function emailHref(data: QuoteData) {
  return `mailto:${business.email}?subject=${encodeURIComponent(`Window cleaning quote — ${data.postcode.trim().toUpperCase()}`)}&body=${encodeURIComponent(enquiryText(data))}`;
}

export async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const input = document.createElement('textarea');
  input.value = text;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  const copied = document.execCommand('copy');
  input.remove();
  if (!copied) throw new Error('Copy unavailable');
}

export function downloadBrief() {
  const link = document.createElement('a');
  link.href = '/strategy-brief.md';
  link.download = 'McLean-Windows-Strategy-Brief.md';
  document.body.appendChild(link);
  link.click();
  link.remove();
  track('strategy_download');
}
