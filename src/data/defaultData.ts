import type { Font, FontPairing, TypographyProps } from '@/types';

export const SYSTEM_FONTS: Font[] = [
  {
    id: 'system-ui',
    name: 'System UI',
    family: 'system-ui',
    category: 'sans-serif',
    source: 'system',
    weights: [400, 500, 600, 700],
  },
  {
    id: 'georgia',
    name: 'Georgia',
    family: 'Georgia',
    category: 'serif',
    source: 'system',
    weights: [400, 700],
  },
  {
    id: 'times',
    name: 'Times New Roman',
    family: '"Times New Roman"',
    category: 'serif',
    source: 'system',
    weights: [400, 700],
  },
  {
    id: 'arial',
    name: 'Arial',
    family: 'Arial',
    category: 'sans-serif',
    source: 'system',
    weights: [400, 700],
  },
  {
    id: 'courier',
    name: 'Courier New',
    family: '"Courier New"',
    category: 'monospace',
    source: 'system',
    weights: [400, 700],
  },
];

export const GOOGLE_FONTS_PRESET: Font[] = [
  {
    id: 'playfair-display',
    name: 'Playfair Display',
    family: '"Playfair Display"',
    category: 'display',
    source: 'google',
    weights: [400, 500, 600, 700, 800, 900],
    variants: ['regular', 'italic'],
    subsets: ['latin'],
  },
  {
    id: 'roboto',
    name: 'Roboto',
    family: 'Roboto',
    category: 'sans-serif',
    source: 'google',
    weights: [100, 300, 400, 500, 700, 900],
    variants: ['regular', 'italic'],
    subsets: ['latin'],
  },
  {
    id: 'lora',
    name: 'Lora',
    family: 'Lora',
    category: 'serif',
    source: 'google',
    weights: [400, 500, 600, 700],
    variants: ['regular', 'italic'],
    subsets: ['latin'],
  },
  {
    id: 'source-sans-3',
    name: 'Source Sans 3',
    family: '"Source Sans 3"',
    category: 'sans-serif',
    source: 'google',
    weights: [200, 300, 400, 500, 600, 700, 800, 900],
    variants: ['regular', 'italic'],
    subsets: ['latin'],
  },
  {
    id: 'merriweather',
    name: 'Merriweather',
    family: 'Merriweather',
    category: 'serif',
    source: 'google',
    weights: [300, 400, 700, 900],
    variants: ['regular', 'italic'],
    subsets: ['latin'],
  },
  {
    id: 'poppins',
    name: 'Poppins',
    family: 'Poppins',
    category: 'sans-serif',
    source: 'google',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variants: ['regular', 'italic'],
    subsets: ['latin'],
  },
  {
    id: 'montserrat',
    name: 'Montserrat',
    family: 'Montserrat',
    category: 'sans-serif',
    source: 'google',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variants: ['regular', 'italic'],
    subsets: ['latin'],
  },
  {
    id: 'inconsolata',
    name: 'Inconsolata',
    family: 'Inconsolata',
    category: 'monospace',
    source: 'google',
    weights: [200, 300, 400, 500, 600, 700, 800, 900],
    variants: ['regular'],
    subsets: ['latin'],
  },
];

export const ALL_DEFAULT_FONTS: Font[] = [...SYSTEM_FONTS, ...GOOGLE_FONTS_PRESET];

function createTypography(
  fontFamily: string,
  overrides: Partial<TypographyProps> = {}
): TypographyProps {
  return {
    fontFamily,
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: 0,
    fontWeight: 400,
    fontStyle: 'normal',
    textTransform: 'none',
    ...overrides,
  };
}

export const DEFAULT_PAIRING: FontPairing = {
  id: 'default',
  name: '默认配对',
  heading: createTypography('"Playfair Display"', {
    fontSize: 36,
    lineHeight: 1.2,
    letterSpacing: -0.02,
    fontWeight: 700,
  }),
  body: createTypography('"Source Sans 3"', {
    fontSize: 16,
    lineHeight: 1.6,
    letterSpacing: 0,
    fontWeight: 400,
  }),
  caption: createTypography('"Source Sans 3"', {
    fontSize: 12,
    lineHeight: 1.4,
    letterSpacing: 0.05,
    fontWeight: 400,
    textTransform: 'uppercase',
  }),
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

export const SAMPLE_TEXTS = {
  poster: {
    title: '设计之美',
    subtitle: '探索字体与排版的艺术',
    body: '好的排版不仅仅是让文字可读，更是一种视觉语言的表达。每一个字符、每一行间距都在诉说着故事。',
    caption: 'Typography Matters',
  },
  article: {
    title: '字体排版的艺术与科学',
    subtitle: '如何选择合适的字体组合',
    body: '字体排版是设计中最基础也最重要的元素之一。好的排版能让读者沉浸在内容中，而差的排版则会让读者分心。\n\n选择字体组合时，需要考虑多个因素：字体的气质是否匹配、字号层级是否清晰、可读性是否良好等。标题字体通常选择有个性的展示字体，而正文字体则需要注重长时间阅读的舒适度。\n\n行高也是影响可读性的重要因素。对于正文来说，1.5 到 1.75 倍的行高通常是最佳选择。太窄的行高会让文字拥挤，太宽的行高则会让读者难以找到下一行。',
    caption: '阅读时间：约 3 分钟',
  },
  businessCard: {
    title: '张三',
    subtitle: '高级产品设计师',
    body: '专注于用户体验设计与品牌视觉设计，致力于创造有温度的数字产品。',
    caption: 'hello@example.com · 138-0000-0000',
  },
  hero: {
    title: '打造令人难忘的',
    subtitle: '数字体验',
    body: '我们相信好的设计能够改变世界。从字体选择到交互细节，每一个像素都经过精心打磨。',
    caption: '始于 2024',
  },
};

export const FONT_CATEGORIES = [
  { id: 'serif', name: '衬线体' },
  { id: 'sans-serif', name: '无衬线体' },
  { id: 'display', name: '展示字体' },
  { id: 'handwriting', name: '手写体' },
  { id: 'monospace', name: '等宽字体' },
];
