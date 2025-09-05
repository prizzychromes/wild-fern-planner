import posthog from 'posthog-js';

posthog.init(import.meta.env.VITE_POSTHOG_KEY, {
  api_host: import.meta.env.VITE_POSTHOG_HOST,
  capture_pageview: true,
  persistence: 'localStorage',
  loaded: () => {
    // Session recording is enabled by default if configured in PostHog project settings
    // No need to call .start() directly
  },
});

// Debounce state for events
const lastEvent: Record<string, number> = {};
export function track(event: string, props?: Record<string, any>) {
  const now = Date.now();
  if (lastEvent[event] && now - lastEvent[event] < 2000) {
    return;
  }
  lastEvent[event] = now;
  posthog.capture(event, props);
}

export function setConsent(optIn: boolean) {
  if (optIn) {
    posthog.opt_in_capturing();
  } else {
    posthog.opt_out_capturing();
  }
  localStorage.setItem('wfp-consent-v1', optIn ? '1' : '0');
}

export function getConsent(): boolean {
  return localStorage.getItem('wfp-consent-v1') === '1';
}
