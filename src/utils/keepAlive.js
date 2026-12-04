const DEFAULT_INTERVAL_MS = 300_000;
const REQUEST_TIMEOUT_MS = 10_000;

let activeTimerId = null;
let inFlight = false;
let lastPingTimestamp = 0;
let activeListeners = 0;

function isKeepAliveEnabled() {
  const raw = import.meta.env.VITE_KEEP_ALIVE_ENABLED;
  if (raw === undefined || raw === '') return true;
  return String(raw).toLowerCase() !== 'false' && String(raw) !== '0';
}

function getKeepAliveIntervalMs() {
  const parsed = Number(import.meta.env.VITE_KEEP_ALIVE_INTERVAL_MS);
  if (Number.isFinite(parsed) && parsed >= 10_000) return parsed;
  return DEFAULT_INTERVAL_MS;
}

function getKeepAliveUrl() {
  const base = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
  return `${base}/keep-alive`;
}

/**
 * Sends a single lightweight keep-alive GET request with timeout protection.
 * Never throws or surfaces errors to visitors.
 */
export async function pingKeepAlive() {
  if (typeof window === 'undefined' || inFlight) return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;

  inFlight = true;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller
    ? window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    : null;

  try {
    const response = await fetch(getKeepAliveUrl(), {
      method: 'GET',
      cache: 'no-store',
      credentials: 'omit',
      signal: controller?.signal,
    });
    lastPingTimestamp = Date.now();
    return response.ok;
  } catch {
    return false;
  } finally {
    if (timeoutId !== null) window.clearTimeout(timeoutId);
    inFlight = false;
  }
}

/**
 * Starts the root-level keep-alive scheduler and returns a cleanup function.
 * Guards against duplicate timers under React Strict Mode.
 */
export function startKeepAlive() {
  if (typeof window === 'undefined' || !isKeepAliveEnabled()) {
    return () => {};
  }

  const intervalMs = getKeepAliveIntervalMs();
  activeListeners += 1;

  if (activeTimerId === null) {
    // Send initial request immediately (skip duplicate if Strict Mode remounted within 2s)
    if (Date.now() - lastPingTimestamp > 2_000) {
      void pingKeepAlive();
    }
    activeTimerId = window.setInterval(() => {
      void pingKeepAlive();
    }, intervalMs);
  }

  const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible' && Date.now() - lastPingTimestamp >= intervalMs) {
      void pingKeepAlive();
    }
  };

  document.addEventListener('visibilitychange', handleVisibilityChange);

  return () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    activeListeners = Math.max(0, activeListeners - 1);
    if (activeListeners === 0 && activeTimerId !== null) {
      window.clearInterval(activeTimerId);
      activeTimerId = null;
    }
  };
}

