(() => {
  const id = 'G-621ZVEJ6MK';
  // Respect visitors who declined analytics in the previous banner.
  try {
    if (localStorage.getItem('analytics-choice') === 'no') return;
  } catch {
    // Storage is optional for cookieless measurement.
  }

  function gtag() {
    window.dataLayer.push(arguments);
  }

  window.dataLayer = window.dataLayer || [];
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  gtag('js', new Date());
  gtag('config', id, {
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer.split(/[?#]/)[0],
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);

  const events = {
    'forms.gle': 'assessment_click',
    'wa.me': 'whatsapp_click',
    'www.instagram.com': 'instagram_click'
  };
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || !Object.hasOwn(events, link.hostname)) return;
    gtag('event', link.dataset.event || events[link.hostname]);
  }, true);
})();
