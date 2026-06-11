import html2canvas from 'html2canvas';

export interface ScreenshotOptions {
  format?: 'png' | 'jpeg';
  quality?: number;
  scale?: number;
  filename?: string;
  backgroundColor?: string;
}

export async function takeScreenshot(
  element: HTMLElement,
  options: ScreenshotOptions = {}
): Promise<string> {
  const {
    format = 'png',
    quality = 0.92,
    scale = 2,
    backgroundColor = '#ffffff',
  } = options;

  const canvas = await html2canvas(element, {
    scale,
    backgroundColor,
    useCORS: true,
    allowTaint: true,
    logging: false,
  });

  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  return canvas.toDataURL(mimeType, quality);
}

export async function downloadScreenshot(
  element: HTMLElement,
  options: ScreenshotOptions = {}
): Promise<void> {
  const { format = 'png', filename = 'preview' } = options;
  const dataUrl = await takeScreenshot(element, options);
  
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `${filename}.${format}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export async function copyScreenshotToClipboard(
  element: HTMLElement,
  options: ScreenshotOptions = {}
): Promise<void> {
  const dataUrl = await takeScreenshot(element, options);
  
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  
  await navigator.clipboard.write([
    new ClipboardItem({
      [blob.type]: blob,
    }),
  ]);
}
