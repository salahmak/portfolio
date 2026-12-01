// Umami Cloud analytics: cookieless, so no consent banner needed.
// Website ID from Umami Cloud > Settings > Websites > (site) > Edit. It's public, not a secret.
const UMAMI_WEBSITE_ID = '922481e4-7f8d-4497-add8-3ac19600b32f';

// Only count real visits: production builds served on the live domain
// (skips `npm run dev`, `vite preview` and Vercel preview deployments).
const LIVE_DOMAINS = ['salahmak.dev', 'www.salahmak.dev'];

export function initAnalytics() {
  if (!UMAMI_WEBSITE_ID || !import.meta.env.PROD) return;

  const script = document.createElement('script');
  script.defer = true;
  script.src = 'https://cloud.umami.is/script.js';
  script.dataset.websiteId = UMAMI_WEBSITE_ID;
  script.dataset.domains = LIVE_DOMAINS.join(',');
  document.head.appendChild(script);
}
