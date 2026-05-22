// Ano dinâmico no footer
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});

// Tracking de cliques no WhatsApp e botões com data-event
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-event]');
  if (!el) return;
  const eventName = el.getAttribute('data-event');

  // GA4
  if (typeof gtag === 'function') {
    gtag('event', eventName, {
      event_category: 'engagement',
      event_label: el.getAttribute('href') || '',
      transport_type: 'beacon'
    });
  }

  // Meta Pixel — registra como Contact pra WhatsApp e Lead pros demais
  if (typeof fbq === 'function') {
    if (eventName.startsWith('whatsapp_')) {
      fbq('track', 'Contact', { content_name: eventName });
    } else {
      fbq('trackCustom', eventName);
    }
  }
});
