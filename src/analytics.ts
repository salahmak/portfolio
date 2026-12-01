// Umami Cloud analytics: cookieless, so no consent banner needed.
// Website ID from Umami Cloud > Settings > Websites > (site) > Edit. It's public, not a secret.
const UMAMI_WEBSITE_ID = '922481e4-7f8d-4497-add8-3ac19600b32f';

// Only count real visits: production builds served on the live domain
// (skips `npm run dev`, `vite preview` and Vercel preview deployments).
const LIVE_DOMAINS = ['salahmak.dev', 'www.salahmak.dev'];

declare global {
  interface Window {
    umami?: { track: (...args: unknown[]) => Promise<unknown> };
  }
}

export function initAnalytics() {
  if (!UMAMI_WEBSITE_ID || !import.meta.env.PROD) return;

  const script = document.createElement('script');
  script.defer = true;
  script.src = 'https://cloud.umami.is/script.js';
  script.dataset.websiteId = UMAMI_WEBSITE_ID;
  script.dataset.domains = LIVE_DOMAINS.join(',');
  // Umami's auto-track waits for the window `load` event, i.e. until every image has downloaded.
  // On a phone that can take long enough that a quick QR-scan visitor leaves first and is never
  // counted. Send the pageview as soon as the tracker itself is ready instead. (It's a one-page
  // site, so we don't need auto-track's route-change tracking.)
  script.dataset.autoTrack = 'false';
  script.onload = () => {
    window.umami?.track();
    // Visitors from the business-card QR (salahmak.dev/card redirects here with these UTM params):
    // a dedicated event so card scans are a one-click count in Umami's Events panel.
    if (new URLSearchParams(window.location.search).get('utm_source') === 'business-card') {
      window.umami?.track('card-scan');
    }
  };
  document.head.appendChild(script);
}
