import React, { useState } from 'react';
import {
  SplitSquareHorizontal,
  Eye,
  EyeOff,
  Download,
  Heart,
  Share2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import { useCompareStore } from '@/stores/compareStore';
import { useSceneStore } from '@/stores/sceneStore';
import { usePairingStore } from '@/stores/pairingStore';
import { useFavoritesStore } from '@/stores/favoritesStore';
import { generateCSS } from '@/modules/export/cssExport';
import { downloadJSON } from '@/modules/export/jsonExport';
import { encodePairingToUrl } from '@/utils/urlCodec';
import { copyToClipboard } from '@/utils/common';

interface ToolbarProps {
  onExportScreenshot: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ onExportScreenshot }) => {
  const { isCompareMode, isBlindMode, toggleCompareMode, toggleBlindMode, activePairing, copyToPairing, syncFromCurrentPairing, pairingA, pairingB } = useCompareStore();
  const { zoom, setZoom } = useSceneStore();
  const { currentPairing, resetPairing } = usePairingStore();
  const { favorites, addFavorite, removeFavorite, isFavorited } = useFavoritesStore();
  const [showExportMenu, setShowExportMenu] = useState(false);

  const activePairingData = isCompareMode ? (activePairing === 'A' ? pairingA : pairingB) : currentPairing;
  const favorited = isFavorited(activePairingData.id);

  const handleToggleFavorite = () => {
    if (favorited) {
      removeFavorite(activePairingData.id);
    } else {
      addFavorite(activePairingData);
    }
  };

  const handleCopyCSS = async () => {
    const css = generateCSS(activePairingData);
    await copyToClipboard(css);
    setShowExportMenu(false);
    alert('CSS 代码已复制到剪贴板');
  };

  const handleExportJSON = () => {
    downloadJSON(activePairingData, `${activePairingData.name || 'font-pairing'}.json`);
    setShowExportMenu(false);
  };

  const handleShare = async () => {
    const url = encodePairingToUrl(activePairingData);
    await copyToClipboard(url);
    alert('分享链接已复制到剪贴板');
  };

  return (
    <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 mr-4">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-rose-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">Aa</span>
          </div>
          <span className="font-semibold text-gray-800 text-sm hidden sm:block">字体配对工具</span>
        </div>

        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
          <button
            onClick={toggleCompareMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition-colors ${
              isCompareMode
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <SplitSquareHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">对比模式</span>
          </button>
        </div>

        {isCompareMode && (
          <button
            onClick={toggleBlindMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition-colors ${
              isBlindMode
                ? 'bg-purple-100 text-purple-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isBlindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">盲评</span>
          </button>
        )}

        {isCompareMode && (
          <div className="flex items-center gap-1 ml-2">
            <button
              onClick={() => copyToPairing(activePairing, activePairing === 'A' ? 'B' : 'A')}
              className="px-2 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
              title={`复制到方案 ${activePairing === 'A' ? 'B' : 'A'}`}
            >
              复制到 {activePairing === 'A' ? 'B' : 'A'}
            </button>
          </div>
        )}

        {!isCompareMode && (
          <button
            onClick={resetPairing}
            className="flex items-center gap-1 px-2 py-1.5 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            title="重置为默认"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">重置</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-1">
        <div className="flex items-center gap-0.5 bg-gray-100 rounded-md p-0.5 mr-2">
          <button
            onClick={() => setZoom(zoom - 0.1)}
            className="p-1.5 hover:bg-white rounded text-gray-600 hover:text-gray-900 transition-colors"
            title="缩小"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs text-gray-500 w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom(zoom + 0.1)}
            className="p-1.5 hover:bg-white rounded text-gray-600 hover:text-gray-900 transition-colors"
            title="放大"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={handleToggleFavorite}
          className={`p-2 rounded-md transition-colors ${
            favorited
              ? 'text-rose-500 bg-rose-50'
              : 'text-gray-500 hover:text-rose-500 hover:bg-rose-50'
          }`}
          title={favorited ? '取消收藏' : '收藏方案'}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>

        <button
          onClick={handleShare}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          title="分享链接"
        >
          <Share2 className="w-4 h-4" />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-1.5 px-3 py-2 bg-orange-500 text-white text-sm rounded-md hover:bg-orange-600 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">导出</span>
          </button>
          {showExportMenu && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-1">
              <button
                onClick={() => {
                  onExportScreenshot();
                  setShowExportMenu(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                导出截图 (PNG)
              </button>
              <button
                onClick={handleCopyCSS}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                复制 CSS 代码
              </button>
              <button
                onClick={handleExportJSON}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                导出方案 JSON
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
