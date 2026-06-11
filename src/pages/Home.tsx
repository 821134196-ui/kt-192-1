import React, { useState, useRef, useEffect } from 'react';
import { Toolbar } from '@/components/panels/Toolbar';
import { FontPanel } from '@/components/panels/FontPanel';
import { PropertyPanel } from '@/components/panels/PropertyPanel';
import { PreviewCanvas } from '@/components/preview/PreviewCanvas';
import { SceneTabs } from '@/components/preview/SceneTabs';
import { CompareView } from '@/components/compare/CompareView';
import { FavoritesDrawer } from '@/components/favorites/FavoritesDrawer';
import { FontSelectorDrawer } from '@/components/panels/FontSelectorDrawer';
import { useSceneStore } from '@/stores/sceneStore';
import { usePairingStore } from '@/stores/pairingStore';
import { useCompareStore } from '@/stores/compareStore';
import { useFavoritesStore } from '@/stores/favoritesStore';
import { useFontStore } from '@/stores/fontStore';
import { downloadScreenshot } from '@/modules/export/screenshot';
import { decodePairingFromUrl } from '@/utils/urlCodec';
import { loadGoogleFontsStylesheet } from '@/modules/fontLoader/googleFonts';
import { GOOGLE_FONTS_PRESET } from '@/data/defaultData';
import { PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen, Heart } from 'lucide-react';

export default function Home() {
  const { currentScene, zoom, sampleTextOverrides } = useSceneStore();
  const { currentPairing, importPairing } = usePairingStore();
  const { isCompareMode } = useCompareStore();
  const { loadFavorites, toggleDrawer } = useFavoritesStore();
  const { loadedFonts } = useFontStore();
  
  const canvasRef = useRef<HTMLDivElement>(null);
  const [leftPanelOpen, setLeftPanelOpen] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [fontSelectorOpen, setFontSelectorOpen] = useState(false);
  const [fontSelectorTarget, setFontSelectorTarget] = useState<'heading' | 'body' | 'caption'>('heading');

  useEffect(() => {
    loadFavorites();
    loadGoogleFontsStylesheet(GOOGLE_FONTS_PRESET);
    
    const decoded = decodePairingFromUrl();
    if (decoded) {
      importPairing(decoded);
    }
  }, []);

  const handleExportScreenshot = async () => {
    if (canvasRef.current) {
      try {
        await downloadScreenshot(canvasRef.current, {
          format: 'png',
          filename: `font-pairing-${currentScene}`,
          scale: 2,
        });
      } catch (e) {
        console.error('Screenshot export error:', e);
        alert('导出截图失败，请重试');
      }
    }
  };

  const handleOpenFontSelector = (target: 'heading' | 'body' | 'caption') => {
    setFontSelectorTarget(target);
    setFontSelectorOpen(true);
    setLeftPanelOpen(false);
  };

  const handleSelectFontFromDrawer = (fontFamily: string, target: 'heading' | 'body' | 'caption') => {
    if (isCompareMode) {
      const store = useCompareStore.getState();
      if (target === 'heading') {
        store.setHeadingFont(activePairingSide, fontFamily);
      } else if (target === 'body') {
        store.setBodyFont(activePairingSide, fontFamily);
      } else {
        store.setCaptionFont(activePairingSide, fontFamily);
      }
    } else {
      const store = usePairingStore.getState();
      if (target === 'heading') {
        store.setHeadingFont(fontFamily);
      } else if (target === 'body') {
        store.setBodyFont(fontFamily);
      } else {
        store.setCaptionFont(fontFamily);
      }
    }
  };

  const activePairing = useCompareStore((state) => 
    state.isCompareMode 
      ? state.activePairing === 'A' ? state.pairingA : state.pairingB
      : currentPairing
  );
  
  const activePairingSide = useCompareStore((state) => state.activePairing);

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      <Toolbar onExportScreenshot={handleExportScreenshot} />

      <div className="flex-1 flex overflow-hidden">
        {/* 左侧字体面板 */}
        {leftPanelOpen && (
          <div className="w-64 flex-shrink-0 border-r border-gray-200 bg-white z-10">
            <FontPanel defaultTarget="heading" onClose={() => setLeftPanelOpen(false)} />
          </div>
        )}

        {/* 中间预览区 */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex items-center justify-between px-3 py-2 bg-white border-b border-gray-200">
            <button
              onClick={() => setLeftPanelOpen(!leftPanelOpen)}
              className={`p-1.5 rounded transition-colors ${
                leftPanelOpen 
                  ? 'text-orange-600 bg-orange-50' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
              title={leftPanelOpen ? '收起字体面板' : '展开字体面板'}
            >
              {leftPanelOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            
            <SceneTabs />
            
            <div className="flex items-center gap-0.5">
              <button
                onClick={toggleDrawer}
                className="p-1.5 text-gray-500 hover:text-rose-500 hover:bg-rose-50 rounded transition-colors"
                title="收藏夹"
              >
                <Heart className="w-4 h-4" />
              </button>
              <button
                onClick={() => setRightPanelOpen(!rightPanelOpen)}
                className={`p-1.5 rounded transition-colors ${
                  rightPanelOpen 
                    ? 'text-orange-600 bg-orange-50' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
                title={rightPanelOpen ? '收起属性面板' : '展开属性面板'}
              >
                {rightPanelOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            {isCompareMode ? (
              <CompareView />
            ) : (
              <div className="h-full">
                <PreviewCanvas
                  ref={canvasRef}
                  sceneId={currentScene}
                  pairing={activePairing}
                  zoom={zoom}
                  customText={sampleTextOverrides}
                />
              </div>
            )}
          </div>
        </div>

        {/* 右侧属性面板 */}
        {rightPanelOpen && (
          <div className="w-64 flex-shrink-0 border-l border-gray-200 bg-white z-10">
            <PropertyPanel onOpenFontSelector={handleOpenFontSelector} />
          </div>
        )}
      </div>

      {/* 字体选择器抽屉 */}
      <FontSelectorDrawer
        isOpen={fontSelectorOpen}
        targetType={fontSelectorTarget}
        onClose={() => setFontSelectorOpen(false)}
        onSelectFont={handleSelectFontFromDrawer}
      />

      {/* 收藏抽屉 */}
      <FavoritesDrawer />
    </div>
  );
}
