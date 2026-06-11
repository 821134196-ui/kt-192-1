import type { FontPairing } from '@/types';
import { DEFAULT_PAIRING } from '@/data/defaultData';

export function encodePairingToUrl(pairing: FontPairing): string {
  try {
    const data = JSON.stringify(pairing);
    const encoded = btoa(unescape(encodeURIComponent(data)));
    const url = new URL(window.location.href);
    url.searchParams.set('pairing', encoded);
    return url.toString();
  } catch (e) {
    console.error('Encode pairing error:', e);
    return window.location.href;
  }
}

export function decodePairingFromUrl(): FontPairing | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('pairing');
    if (!encoded) return null;
    const decoded = decodeURIComponent(escape(atob(encoded)));
    const pairing = JSON.parse(decoded) as FontPairing;
    return { ...DEFAULT_PAIRING, ...pairing };
  } catch (e) {
    console.error('Decode pairing error:', e);
    return null;
  }
}
