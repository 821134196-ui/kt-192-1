import type { Font } from '@/types';
import { generateId } from '@/utils/common';

export async function uploadLocalFont(file: File): Promise<Font> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const fontName = file.name.replace(/\.[^/.]+$/, '');
      const fontFamily = `local-${fontName.replace(/[^a-zA-Z0-9]/g, '-')}`;
      const fontId = generateId();

      const fontFace = new FontFace(fontFamily, e.target?.result as ArrayBuffer);
      fontFace
        .load()
        .then((loadedFace) => {
          document.fonts.add(loadedFace);
          const font: Font = {
            id: fontId,
            name: fontName,
            family: fontFamily,
            category: 'sans-serif',
            source: 'local',
            weights: [400],
            uploadedAt: Date.now(),
            fileName: file.name,
          };
          resolve(font);
        })
        .catch(reject);
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

export function removeLocalFont(fontFamily: string): void {
  const fonts = document.fonts;
  const fontFaces = Array.from(fonts);
  const targetFace = fontFaces.find((f) => f.family === fontFamily);
  if (targetFace) {
    fonts.delete(targetFace);
  }
}
