import React from 'react';
import { Image, FileText, CreditCard, LayoutTemplate } from 'lucide-react';
import { useSceneStore } from '@/stores/sceneStore';
import type { SceneId } from '@/types';
import { SCENE_LIST } from '@/modules/sceneRenderer/registry';

const iconMap: Record<string, React.ReactNode> = {
  image: <Image className="w-4 h-4" />,
  'file-text': <FileText className="w-4 h-4" />,
  'credit-card': <CreditCard className="w-4 h-4" />,
  'layout-template': <LayoutTemplate className="w-4 h-4" />,
};

export const SceneTabs: React.FC = () => {
  const { currentScene, setCurrentScene } = useSceneStore();

  return (
    <div className="flex items-center gap-1 p-2 bg-white border-b border-gray-200">
      {SCENE_LIST.map((scene) => (
        <button
          key={scene.id}
          onClick={() => setCurrentScene(scene.id as SceneId)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition-colors ${
            currentScene === scene.id
              ? 'bg-gray-900 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
          title={scene.description}
        >
          {iconMap[scene.icon]}
          <span>{scene.name}</span>
        </button>
      ))}
    </div>
  );
};
