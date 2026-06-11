import type { SceneId, SceneMeta } from '@/types';

export const SCENE_META: Record<SceneId, SceneMeta> = {
  poster: {
    id: 'poster',
    name: '海报',
    description: '竖版海报排版预览',
    icon: 'image',
    defaultWidth: 400,
    defaultHeight: 600,
  },
  article: {
    id: 'article',
    name: '文章',
    description: '长文阅读排版预览',
    icon: 'file-text',
    defaultWidth: 680,
    defaultHeight: 800,
  },
  'business-card': {
    id: 'business-card',
    name: '名片',
    description: '商务名片排版预览',
    icon: 'credit-card',
    defaultWidth: 350,
    defaultHeight: 200,
  },
  hero: {
    id: 'hero',
    name: '网页 Hero',
    description: '首页首屏排版预览',
    icon: 'layout-template',
    defaultWidth: 800,
    defaultHeight: 450,
  },
};

export const SCENE_LIST: SceneMeta[] = Object.values(SCENE_META);

export function getSceneMeta(id: SceneId): SceneMeta {
  return SCENE_META[id];
}
