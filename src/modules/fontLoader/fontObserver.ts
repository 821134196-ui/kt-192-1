export async function waitForFontLoad(fontFamily: string, timeout = 3000): Promise<boolean> {
  try {
    if (typeof document.fonts?.load === 'function') {
      await document.fonts.load(`16px "${fontFamily}"`);
      return true;
    }
    return true;
  } catch (e) {
    console.warn(`Font load timeout: ${fontFamily}`, e);
    return false;
  }
}

export function isFontLoaded(fontFamily: string): boolean {
  if (!document.fonts) return true;
  const fontFaces = Array.from(document.fonts);
  return fontFaces.some(
    (f) => f.family.replace(/"/g, '') === fontFamily.replace(/"/g, '') && f.status === 'loaded'
  );
}

export function onFontsLoaded(callback: () => void): () => void {
  if (!document.fonts) {
    callback();
    return () => {};
  }

  if (document.fonts.status === 'loaded') {
    callback();
    return () => {};
  }

  const handler = () => {
    if (document.fonts.status === 'loaded') {
      callback();
      document.fonts.removeEventListener('loadingdone', handler);
    }
  };

  document.fonts.addEventListener('loadingdone', handler);
  return () => document.fonts.removeEventListener('loadingdone', handler);
}
