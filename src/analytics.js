import ReactGA from 'react-ga4';

const MEASUREMENT_ID = 'G-EKSDMFT1B3';

let initialized = false;

function isAnalyticsEnabled() {
  if (typeof window === 'undefined') return false;
  if (!import.meta.env.PROD) return false;
  const host = window.location.hostname;
  return host !== 'localhost' && host !== '127.0.0.1';
}

export function initAnalytics() {
  if (initialized || !isAnalyticsEnabled()) return;
  ReactGA.initialize(MEASUREMENT_ID);
  initialized = true;
}

export function trackEvent(eventName, params = {}) {
  if (!isAnalyticsEnabled()) return;
  if (!initialized) initAnalytics();
  ReactGA.event(eventName, params);
}
