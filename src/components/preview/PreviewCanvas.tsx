import React, { useMemo, forwardRef, useRef, useEffect, useState } from 'react';
import type { SceneProps, SceneId, FontPairing } from '@/types';
import { PosterScene } from './PosterScene';
import { ArticleScene } from './ArticleScene';
import { BusinessCardScene } from './BusinessCardScene';
import { HeroScene } from './HeroScene';
import { SAMPLE_TEXTS } from '@/data/defaultData';

interface PreviewCanvasProps {
  sceneId: SceneId;
  pairing: FontPairing;
  zoom?: number;
  customText?: Partial<{ title: string; subtitle: string; body: string; caption: string }>;
  fitToScreen?: boolean;
}

const sceneDimensions: Record<SceneId, { width: number; height: number }> = {
  poster: { width: 400, height: 600 },
  article: { width: 680, height: 800 },
  'business-card': { width: 350, height: 200 },
  hero: { width: 800, height: 450 },
};

const sceneComponents: Record<SceneId, React.FC<SceneProps>> = {
  poster: PosterScene,
  article: ArticleScene,
  'business-card': BusinessCardScene,
  hero: HeroScene,
};

export const PreviewCanvas = forwardRef<HTMLDivElement, PreviewCanvasProps>(
  ({ sceneId, pairing, zoom = 1, customText, fitToScreen = true }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerSize, setContainerSize] = useState({ width: 800, height: 600 });
    
    const SceneComponent = sceneComponents[sceneId];
    const dimensions = sceneDimensions[sceneId];
    const defaultSample = SAMPLE_TEXTS[sceneId];
    
    const sampleText = useMemo(
      () => ({
        title: customText?.title || defaultSample.title,
        subtitle: customText?.subtitle || defaultSample.subtitle,
        body: customText?.body || defaultSample.body,
        caption: customText?.caption || defaultSample.caption,
      }),
      [customText, defaultSample]
    );

    useEffect(() => {
      if (!containerRef.current) return;
      
      const updateSize = () => {
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          setContainerSize({ width: rect.width, height: rect.height });
        }
      };

      updateSize();
      const observer = new ResizeObserver(updateSize);
      observer.observe(containerRef.current);
      
      return () => observer.disconnect();
    }, []);

    const finalScale = useMemo(() => {
      if (!fitToScreen) return zoom;
      
      const padding = 64;
      const availableWidth = containerSize.width - padding;
      const availableHeight = containerSize.height - padding;
      
      const scaleX = availableWidth / dimensions.width;
      const scaleY = availableHeight / dimensions.height;
      const fitScale = Math.min(scaleX, scaleY, 1);
      
      return fitScale * zoom;
    }, [containerSize, dimensions, zoom, fitToScreen]);

    return (
      <div 
        ref={containerRef}
        className="w-full h-full flex items-center justify-center bg-gray-100 overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #f3f4f6 25%, transparent 25%),
            linear-gradient(-45deg, #f3f4f6 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #f3f4f6 75%),
            linear-gradient(-45deg, transparent 75%, #f3f4f6 75%)
          `,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
        }}
      >
        <div
          className="relative shadow-2xl rounded-lg overflow-hidden bg-white"
          style={{
            width: dimensions.width,
            height: dimensions.height,
            transform: `scale(${finalScale})`,
            transformOrigin: 'center center',
          }}
        >
          <div
            ref={ref}
            className="w-full h-full"
          >
            <SceneComponent pairing={pairing} sampleText={sampleText} />
          </div>
        </div>
      </div>
    );
  }
);

PreviewCanvas.displayName = 'PreviewCanvas';
