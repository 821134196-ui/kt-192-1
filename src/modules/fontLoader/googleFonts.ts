import type { Font } from '@/types';

export function buildGoogleFontsUrl(fonts: Font[], weights: number[] = [400, 700]): string {
  if (fonts.length === 0) return '';

  const families = fonts
    .filter(f => f.source === 'google')
    .map(font => {
      const familyName = font.name.replace(/ /g, '+');
      const wghts = (font.weights || weights).join(';');
      const ital = font.variants?.includes('italic') ? `ital,wght@0,${wghts};1,${wghts}` : `wght@${wghts}`;
      return `family=${familyName}:${ital}`;
    })
    .join('&');

  if (!families) return '';
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

export function loadGoogleFontsStylesheet(fonts: Font[]): void {
  const url = buildGoogleFontsUrl(fonts);
  if (!url) return;

  const existingLink = document.getElementById('google-fonts-link') as HTMLLinkElement | null;
  if (existingLink) {
    existingLink.href = url;
    return;
  }

  const link = document.createElement('link');
  link.id = 'google-fonts-link';
  link.rel = 'stylesheet';
  link.href = url;
  document.head.appendChild(link);
}

export async function fetchGoogleFontsList(): Promise<Font[]> {
  try {
    const response = await fetch(
      'https://www.googleapis.com/webfonts/v1/webfonts?key=AIzaSyDyML3_L3fP5zU-5-G8QZ5y4JSeoFhHf6o&sort=popularity'
    );
    if (!response.ok) throw new Error('Failed to fetch Google Fonts');
    const data = await response.json();
    
    return data.items.slice(0, 100).map((item: any) => ({
      id: item.family.toLowerCase().replace(/ /g, '-'),
      name: item.family,
      family: `"${item.family}"`,
      category: item.category as Font['category'],
      source: 'google' as const,
      weights: item.weights.map((w: string) => parseInt(w)).filter((w: number) => w >= 100 && w <= 900),
      variants: item.variants,
      subsets: item.subsets,
    }));
  } catch (e) {
    console.warn('Failed to fetch Google Fonts list, using preset fonts', e);
    return [];
  }
}
