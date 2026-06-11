export interface Font {
  id: string;
  name: string;
  family: string;
  category: 'serif' | 'sans-serif' | 'display' | 'handwriting' | 'monospace';
  source: 'google' | 'local' | 'system';
  weights: number[];
  variants?: string[];
  subsets?: string[];
  uploadedAt?: number;
  fileName?: string;
}

export interface TypographyProps {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  fontWeight: number;
  fontStyle: 'normal' | 'italic';
  textTransform: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
}

export interface FontPairing {
  id: string;
  name: string;
  heading: TypographyProps;
  body: TypographyProps;
  caption: TypographyProps;
  createdAt: number;
  updatedAt: number;
}

export type SceneId = 'poster' | 'article' | 'business-card' | 'hero';

export interface SceneMeta {
  id: SceneId;
  name: string;
  description: string;
  icon: string;
  defaultWidth: number;
  defaultHeight: number;
}

export interface SceneProps {
  pairing: FontPairing;
  sampleText?: {
    title?: string;
    subtitle?: string;
    body?: string;
    caption?: string;
  };
}

export type ExportFormat = 'png' | 'jpeg' | 'css' | 'json';

export interface ReadabilityScore {
  fontSize: { value: number; status: 'good' | 'ok' | 'poor'; tip: string };
  lineHeight: { value: number; status: 'good' | 'ok' | 'poor'; tip: string };
  lineLength: { value: number; status: 'good' | 'ok' | 'poor'; tip: string };
}
