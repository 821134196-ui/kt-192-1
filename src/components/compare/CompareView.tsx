import React, { useRef } from 'react';
import { PreviewCanvas } from '@/components/preview/PreviewCanvas';
import { useCompareStore } from '@/stores/compareStore';
import { useSceneStore } from '@/stores/sceneStore';
import { downloadScreenshot } from '@/modules/export/screenshot';
import { Copy, ArrowRightLeft } from 'lucide-react';

interface CompareViewProps {
  onExportScreenshot?: () => void;
}

export const CompareView: React.FC<CompareViewProps> = () => {
  const { pairingA, pairingB, isBlindMode, blindSeed, activePairing, setActivePairing, copyToPairing } = useCompareStore();
  const { currentScene, zoom, sampleTextOverrides } = useSceneStore();
  const canvasARef = useRef<HTMLDivElement>(null);
  const canvasBRef = useRef<HTMLDivElement>(null);

  const displayA = isBlindMode ? (blindSeed > 0.5 ? pairingA : pairingB) : pairingA;
  const displayB = isBlindMode ? (blindSeed > 0.5 ? pairingB : pairingA) : pairingB;

  const labelA = isBlindMode ? '方案 1' : '方案 A';
  const labelB = isBlindMode ? '方案 2' : '方案 B';

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="flex-1 flex gap-2 p-4 overflow-hidden">
        <div className="flex-1 flex flex-col bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2">
              <span className={`text-sm font-medium ${activePairing === 'A' ? 'text-orange-600' : 'text-gray-600'}`}>
                {labelA}
              </span>
              {!isBlindMode && (
                <button
                  onClick={() => setActivePairing('A')}
                  className={`text-xs px-2 py-0.5 rounded transition-colors ${
                    activePairing === 'A'
                      ? 'bg-orange-100 text-orange-600'
                      : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                  }`}
                >
                  {activePairing === 'A' ? '编辑中' : '点击编辑'}
                </button>
              )}
            </div>
            {!isBlindMode && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => copyToPairing('A', 'B')}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  title="复制到方案 B"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
          <div className="flex-1 overflow-auto">
            <PreviewCanvas
              ref={canvasARef}
              sceneId={currentScene}
              pairing={displayA}
              zoom={zoom}
              customText={sampleTextOverrides}
            />
          </div>
        </div>

        <div className="flex items-center">
          <div className="w-px h-full bg-gray-200 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm">
              <ArrowRightLeft className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-2">
              <span className={`text-sm font-medium ${activePairing === 'B' ? 'text-orange-600' : 'text-gray-600'}`}>
                {labelB}
              </span>
              {!isBlindMode && (
                <button
                  onClick={() => setActivePairing('B')}
                  className={`text-xs px-2 py-0.5 rounded transition-colors ${
                    activePairing === 'B'
                      ? 'bg-orange-100 text-orange-600'
                      : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                  }`}
                >
                  {activePairing === 'B' ? '编辑中' : '点击编辑'}
                </button>
              )}
            </div>
            {!isBlindMode && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => copyToPairing('B', 'A')}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  title="复制到方案 A"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
          <div className="flex-1 overflow-auto">
            <PreviewCanvas
              ref={canvasBRef}
              sceneId={currentScene}
              pairing={displayB}
              zoom={zoom}
              customText={sampleTextOverrides}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
