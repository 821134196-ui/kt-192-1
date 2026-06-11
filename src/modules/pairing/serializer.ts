import type { FontPairing, TypographyProps } from '@/types';
import { DEFAULT_PAIRING } from '@/data/defaultData';

export function clonePairing(pairing: FontPairing): FontPairing {
  return {
    ...pairing,
    heading: { ...pairing.heading },
    body: { ...pairing.body },
    caption: { ...pairing.caption },
  };
}

export function createDefaultPairing(): FontPairing {
  return clonePairing(DEFAULT_PAIRING);
}

export function updateTypographyProps(
  target: TypographyProps,
  updates: Partial<TypographyProps>
): TypographyProps {
  return { ...target, ...updates };
}

export function generatePairingName(pairing: FontPairing): string {
  const headingName = pairing.heading.fontFamily.replace(/"/g, '').split(',')[0].trim();
  const bodyName = pairing.body.fontFamily.replace(/"/g, '').split(',')[0].trim();
  return `${headingName} + ${bodyName}`;
}

export function validatePairing(pairing: unknown): pairing is FontPairing {
  if (typeof pairing !== 'object' || pairing === null) return false;
  const p = pairing as Record<string, unknown>;
  return (
    typeof p.id === 'string' &&
    typeof p.name === 'string' &&
    typeof p.heading === 'object' &&
    typeof p.body === 'object' &&
    typeof p.createdAt === 'number' &&
    typeof p.updatedAt === 'number'
  );
}
