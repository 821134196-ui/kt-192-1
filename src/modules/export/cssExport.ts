import type { FontPairing } from '@/types';

export function generateCSS(pairing: FontPairing): string {
  const headingFont = getFontFamilyWithFallback(pairing.heading.fontFamily, 'heading');
  const bodyFont = getFontFamilyWithFallback(pairing.body.fontFamily, 'body');
  const captionFont = getFontFamilyWithFallback(pairing.caption.fontFamily, 'caption');

  return `/* 字体配对方案：${pairing.name} */
/* 生成时间：${new Date().toLocaleString()} */

:root {
  --font-heading: ${headingFont};
  --font-body: ${bodyFont};
  --font-caption: ${captionFont};
  
  --font-size-heading: ${pairing.heading.fontSize}px;
  --font-size-body: ${pairing.body.fontSize}px;
  --font-size-caption: ${pairing.caption.fontSize}px;
  
  --line-height-heading: ${pairing.heading.lineHeight};
  --line-height-body: ${pairing.body.lineHeight};
  --line-height-caption: ${pairing.caption.lineHeight};
  
  --letter-spacing-heading: ${pairing.heading.letterSpacing}em;
  --letter-spacing-body: ${pairing.body.letterSpacing}em;
  --letter-spacing-caption: ${pairing.caption.letterSpacing}em;
  
  --font-weight-heading: ${pairing.heading.fontWeight};
  --font-weight-body: ${pairing.body.fontWeight};
  --font-weight-caption: ${pairing.caption.fontWeight};
}

.heading {
  font-family: var(--font-heading);
  font-size: var(--font-size-heading);
  font-weight: var(--font-weight-heading);
  line-height: var(--line-height-heading);
  letter-spacing: var(--letter-spacing-heading);
  font-style: ${pairing.heading.fontStyle};
  text-transform: ${pairing.heading.textTransform};
}

.body {
  font-family: var(--font-body);
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-body);
  line-height: var(--line-height-body);
  letter-spacing: var(--letter-spacing-body);
  font-style: ${pairing.body.fontStyle};
}

.caption {
  font-family: var(--font-caption);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-caption);
  line-height: var(--line-height-caption);
  letter-spacing: var(--letter-spacing-caption);
  font-style: ${pairing.caption.fontStyle};
  text-transform: ${pairing.caption.textTransform};
}
`;
}

function getFontFamilyWithFallback(fontFamily: string, type: 'heading' | 'body' | 'caption'): string {
  const fallbacks = {
    heading: 'Georgia, serif',
    body: 'system-ui, -apple-system, sans-serif',
    caption: 'system-ui, -apple-system, sans-serif',
  };
  
  const cleanFamily = fontFamily.replace(/"/g, "'");
  if (cleanFamily.includes('serif') || cleanFamily.includes('Serif')) {
    return `${cleanFamily}, Georgia, serif`;
  }
  if (cleanFamily.includes('monospace') || cleanFamily.includes('Mono')) {
    return `${cleanFamily}, "Courier New", monospace`;
  }
  return `${cleanFamily}, ${fallbacks[type]}`;
}

export function downloadCSS(pairing: FontPairing, filename = 'font-pairing.css'): void {
  const css = generateCSS(pairing);
  downloadFile(css, filename, 'text/css');
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
