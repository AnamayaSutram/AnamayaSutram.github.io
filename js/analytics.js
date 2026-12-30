(() => {
  const id = 'G-621ZVEJ6MK';
  const key = 'analytics-choice';
  let choice;
  try {
    choice = localStorage.getItem(key);
  } catch {
    // Storage may be blocked. Ask again on the next page.
  }

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'Cookie settings';
  document.querySelector('.footer-bottom').append(settings);

  const banner = document.createElement('section');
  banner.className = 'analytics-choice';
  banner.setAttribute('aria-label', 'Analytics cookies');
  banner.innerHTML = `
    <p>May we use Google Analytics cookies to measure visits and see which programmes and links people click? You can change your choice in Cookie settings.</p>
    <button type="button" value="yes">Accept</button>
    <button type="button" value="no">Decline</button>`;
  banner.hidden = choice === 'yes' || choice === 'no';
  document.body.append(banner);
  settings.onclick = () => {
    banner.hidden = false;
    banner.querySelector('button').focus();
  };

  function gtag() {
    window.dataLayer.push(arguments);
  }

  function enableAnalytics() {
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      analytics_storage: 'granted',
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
  }

  if (choice === 'yes') enableAnalytics();
  banner.onclick = (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    banner.hidden = true;
    const previous = choice;
    choice = button.value;
    try {
      localStorage.setItem(key, choice);
    } catch {
      // Keep the choice for this page only.
    }
    if (choice === previous) return;
    if (choice === 'yes') {
      enableAnalytics();
    } else if (previous === 'yes') {
      window['ga-disable-' + id] = true;
      gtag('consent', 'update', { analytics_storage: 'denied' });
      location.reload();
    }
  };

  const events = {
    'forms.gle': 'assessment_click',
    'wa.me': 'whatsapp_click',
    'www.instagram.com': 'instagram_click'
  };
  document.addEventListener('click', (event) => {
    if (choice !== 'yes') return;
    const link = event.target.closest('a[href]');
    if (!link || !Object.hasOwn(events, link.hostname)) return;
    gtag('event', link.dataset.event || events[link.hostname]);
  }, true);
})();
