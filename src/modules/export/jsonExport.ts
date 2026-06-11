import type { FontPairing } from '@/types';

export function generatePairingJSON(pairing: FontPairing): string {
  return JSON.stringify(pairing, null, 2);
}

export function downloadJSON(pairing: FontPairing, filename = 'font-pairing.json'): void {
  const json = generatePairingJSON(pairing);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function importPairingFromJSON(json: string): FontPairing | null {
  try {
    const parsed = JSON.parse(json);
    if (parsed && typeof parsed.id === 'string' && typeof parsed.name === 'string') {
      return parsed as FontPairing;
    }
    return null;
  } catch {
    return null;
  }
}
