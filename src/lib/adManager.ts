import adZones from '../data/adZones.json';

export interface AdZonesConfig {
  enabled: boolean;
  siteId: string;
  units: Record<
    string,
    {
      id?: string;
      name?: string;
      enabled?: boolean;
      key?: string;
      width?: number;
      height?: number;
      src?: string;
    }
  >;
}

const zonesConfig = adZones as unknown as AdZonesConfig;

export function isAdsEnabled(envOverride: string | boolean | undefined = import.meta.env?.PUBLIC_ADS_ENABLED): boolean {
  if (envOverride === true || envOverride === 'true') return true;
  if (envOverride === false || envOverride === 'false') return false;
  return Boolean(zonesConfig.enabled);
}

const POPUNDER_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 1 per 24h
const POPUNDER_STORAGE_KEY = 'sp_popunder_last';
const POPUNDER_SESSION_KEY = 'sp_popunder_session';

export function isExemptRoute(pathname: string): boolean {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  return (
    clean === '/privacy' ||
    clean === '/terms' ||
    clean === '/disclaimer' ||
    clean === '/about' ||
    clean === '/contact'
  );
}

/**
 * Fires at most one popunder ONLY after the user's first spin/result,
 * capped at 1 per 24 hours via localStorage + sessionStorage.
 */
export function triggerPopunderAfterResult(currentPath: string): boolean {
  if (typeof window === 'undefined') return false;
  if (!isAdsEnabled((window as any).PUBLIC_ADS_ENABLED) || isExemptRoute(currentPath)) return false;

  const popCfg = zonesConfig.units?.popunder;
  if (!popCfg?.enabled || !popCfg.src) return false;
  if (sessionStorage.getItem(POPUNDER_SESSION_KEY) === '1') return false;

  const now = Date.now();
  const last = parseInt(localStorage.getItem(POPUNDER_STORAGE_KEY) || '0', 10);
  if (Number.isFinite(last) && now - last < POPUNDER_COOLDOWN_MS) {
    return false;
  }

  try {
    sessionStorage.setItem(POPUNDER_SESSION_KEY, '1');
    localStorage.setItem(POPUNDER_STORAGE_KEY, String(now));
    if (!(window as any).__spPopunderLoaded) {
      (window as any).__spPopunderLoaded = true;
      const script = document.createElement('script');
      script.async = true;
      script.dataset.cfasync = 'false';
      script.src = popCfg.src;
      document.head.appendChild(script);
    }
    return true;
  } catch {
    return false;
  }
}
