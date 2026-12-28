const PLAY_BASE = 'https://play.google.com/store/apps/details?id=com.credzo.dailyexpense';

// Play passes `referrer` through to the install, so Play Console and the app can attribute the install to this page.
export function playUrl(placement) {
  const referrer = `utm_source=website&utm_medium=organic&utm_campaign=site_${placement}`;
  return `${PLAY_BASE}&referrer=${encodeURIComponent(referrer)}`;
}

export function trackPlayClick(placement) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'play_store_click', { placement });
  }
}
