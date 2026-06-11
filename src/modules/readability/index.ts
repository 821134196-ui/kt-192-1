import type { ReadabilityScore, TypographyProps } from '@/types';

interface ReadabilityConfig {
  containerWidth?: number;
  isPrint?: boolean;
}

export function calculateReadability(
  typography: TypographyProps,
  config: ReadabilityConfig = {}
): ReadabilityScore {
  const { containerWidth = 600, isPrint = false } = config;
  const { fontSize, lineHeight, letterSpacing } = typography;

  const fontSizeScore = assessFontSize(fontSize, isPrint);
  const lineHeightScore = assessLineHeight(lineHeight, fontSize);
  const lineLengthScore = assessLineLength(fontSize, containerWidth, letterSpacing);

  return {
    fontSize: fontSizeScore,
    lineHeight: lineHeightScore,
    lineLength: lineLengthScore,
  };
}

function assessFontSize(
  fontSize: number,
  isPrint: boolean
): { value: number; status: 'good' | 'ok' | 'poor'; tip: string } {
  if (isPrint) {
    const ptSize = fontSize * 0.75;
    if (ptSize >= 10 && ptSize <= 12) {
      return { value: fontSize, status: 'good', tip: '正文字号适合印刷阅读' };
    } else if (ptSize >= 9 && ptSize <= 14) {
      return { value: fontSize, status: 'ok', tip: '字号基本合适，建议 10-12pt' };
    } else {
      return { value: fontSize, status: 'poor', tip: '字号偏离印刷阅读最佳范围' };
    }
  } else {
    if (fontSize >= 16 && fontSize <= 18) {
      return { value: fontSize, status: 'good', tip: '正文字号适合屏幕阅读' };
    } else if (fontSize >= 14 && fontSize <= 20) {
      return { value: fontSize, status: 'ok', tip: '字号基本合适，推荐 16-18px' };
    } else {
      return { value: fontSize, status: 'poor', tip: '字号偏离屏幕阅读最佳范围' };
    }
  }
}

function assessLineHeight(
  lineHeight: number,
  fontSize: number
): { value: number; status: 'good' | 'ok' | 'poor'; tip: string } {
  const ratio = lineHeight;
  const isLargeFont = fontSize >= 24;

  if (isLargeFont) {
    if (ratio >= 1.1 && ratio <= 1.3) {
      return { value: ratio, status: 'good', tip: '大字号行高比例合适' };
    } else if (ratio >= 1.0 && ratio <= 1.4) {
      return { value: ratio, status: 'ok', tip: '大字号行高基本合适' };
    } else {
      return { value: ratio, status: 'poor', tip: '大字号推荐 1.1-1.3 倍行高' };
    }
  } else {
    if (ratio >= 1.5 && ratio <= 1.75) {
      return { value: ratio, status: 'good', tip: '正文行高比例最佳' };
    } else if (ratio >= 1.4 && ratio <= 1.9) {
      return { value: ratio, status: 'ok', tip: '行高基本合适，推荐 1.5-1.75' };
    } else {
      return { value: ratio, status: 'poor', tip: '正文推荐 1.5-1.75 倍行高' };
    }
  }
}

function assessLineLength(
  fontSize: number,
  containerWidth: number,
  letterSpacing: number
): { value: number; status: 'good' | 'ok' | 'poor'; tip: string } {
  const avgCharWidth = fontSize * 0.5 * (1 + letterSpacing);
  const charsPerLine = Math.floor(containerWidth / avgCharWidth);

  if (charsPerLine >= 45 && charsPerLine <= 75) {
    return { value: charsPerLine, status: 'good', tip: `每行约 ${charsPerLine} 字符，长度最佳` };
  } else if (charsPerLine >= 30 && charsPerLine <= 90) {
    return { value: charsPerLine, status: 'ok', tip: `每行约 ${charsPerLine} 字符，基本可接受` };
  } else if (charsPerLine < 30) {
    return { value: charsPerLine, status: 'poor', tip: `每行仅 ${charsPerLine} 字符，过短影响阅读节奏` };
  } else {
    return { value: charsPerLine, status: 'poor', tip: `每行约 ${charsPerLine} 字符，过长容易串行` };
  }
}

export function getReadabilitySummary(score: ReadabilityScore): 'good' | 'ok' | 'poor' {
  const statuses = [score.fontSize.status, score.lineHeight.status, score.lineLength.status];
  if (statuses.every(s => s === 'good')) return 'good';
  if (statuses.some(s => s === 'poor')) return 'poor';
  return 'ok';
}
