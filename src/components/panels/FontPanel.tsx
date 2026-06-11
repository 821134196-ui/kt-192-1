import React, { useRef, useState } from 'react';
import { Search, Upload, X, Filter, Loader2 } from 'lucide-react';
import { useFontStore } from '@/stores/fontStore';
import { usePairingStore } from '@/stores/pairingStore';
import { useCompareStore } from '@/stores/compareStore';
import { FONT_CATEGORIES } from '@/data/defaultData';
import type { Font } from '@/types';

interface FontPanelProps {
  defaultTarget?: 'heading' | 'body' | 'caption';
  onClose?: () => void;
  onSelectFont?: (fontFamily: string, target: 'heading' | 'body' | 'caption') => void;
}

export const FontPanel: React.FC<FontPanelProps> = ({ defaultTarget = 'heading', onClose, onSelectFont }) => {
  const [targetType, setTargetType] = useState<'heading' | 'body' | 'caption'>(defaultTarget);
  const {
    availableFonts,
    loadedFonts,
    loadingFonts,
    searchQuery,
    categoryFilter,
    sourceFilter,
    setSearchQuery,
    setCategoryFilter,
    setSourceFilter,
    loadFont,
    uploadFont,
    getFilteredFonts,
  } = useFontStore();

  const { setHeadingFont, setBodyFont, setCaptionFont, currentPairing } = usePairingStore();
  const { isCompareMode, activePairing, setHeadingFont: setCompareHeadingFont, setBodyFont: setCompareBodyFont, setCaptionFont: setCompareCaptionFont } = useCompareStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const filteredFonts = getFilteredFonts();

  const handleSelectFont = async (font: Font) => {
    if (!loadedFonts.has(font.id) && font.source === 'google') {
      await loadFont(font.id);
    }

    if (onSelectFont) {
      onSelectFont(font.family, targetType);
      return;
    }

    if (isCompareMode) {
      if (targetType === 'heading') {
        setCompareHeadingFont(activePairing, font.family);
      } else if (targetType === 'body') {
        setCompareBodyFont(activePairing, font.family);
      } else {
        setCompareCaptionFont(activePairing, font.family);
      }
    } else {
      if (targetType === 'heading') {
        setHeadingFont(font.family);
      } else if (targetType === 'body') {
        setBodyFont(font.family);
      } else {
        setCaptionFont(font.family);
      }
    }
  };

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    for (let i = 0; i < files.length; i++) {
      try {
        const font = await uploadFont(files[i]);
        if (targetType === 'heading') {
          setHeadingFont(font.family);
        } else if (targetType === 'body') {
          setBodyFont(font.family);
        } else {
          setCaptionFont(font.family);
        }
      } catch (e) {
        console.error('Upload font error:', e);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleUpload(e.dataTransfer.files);
  };

  const currentFontFamily = isCompareMode
    ? activePairing === 'A'
      ? useCompareStore.getState().pairingA[targetType].fontFamily
      : useCompareStore.getState().pairingB[targetType].fontFamily
    : currentPairing[targetType].fontFamily;

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-800">选择字体</h3>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          )}
        </div>
        <div className="flex gap-1 mb-3 bg-gray-100 p-0.5 rounded-md">
          <button
            onClick={() => setTargetType('heading')}
            className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors ${
              targetType === 'heading'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            标题
          </button>
          <button
            onClick={() => setTargetType('body')}
            className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors ${
              targetType === 'body'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            正文
          </button>
          <button
            onClick={() => setTargetType('caption')}
            className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors ${
              targetType === 'caption'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            辅助
          </button>
        </div>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索字体..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
          />
        </div>
        <div className="flex gap-2 text-xs">
          <button
            onClick={() => setSourceFilter('all')}
            className={`px-2 py-1 rounded transition-colors ${
              sourceFilter === 'all'
                ? 'bg-orange-100 text-orange-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            全部
          </button>
          <button
            onClick={() => setSourceFilter('google')}
            className={`px-2 py-1 rounded transition-colors ${
              sourceFilter === 'google'
                ? 'bg-orange-100 text-orange-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Google
          </button>
          <button
            onClick={() => setSourceFilter('system')}
            className={`px-2 py-1 rounded transition-colors ${
              sourceFilter === 'system'
                ? 'bg-orange-100 text-orange-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            系统
          </button>
          <button
            onClick={() => setSourceFilter('local')}
            className={`px-2 py-1 rounded transition-colors ${
              sourceFilter === 'local'
                ? 'bg-orange-100 text-orange-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            本地
          </button>
        </div>
      </div>

      <div className="px-4 py-2 border-b border-gray-100">
        <div className="flex items-center gap-1 flex-wrap">
          <Filter className="w-3 h-3 text-gray-400" />
          {FONT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(categoryFilter === cat.id ? null : cat.id)}
              className={`px-2 py-0.5 text-xs rounded-full transition-colors ${
                categoryFilter === cat.id
                  ? 'bg-gray-800 text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`flex-1 overflow-y-auto ${isDragging ? 'bg-orange-50' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {filteredFonts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8">
            <Search className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">未找到匹配的字体</p>
          </div>
        ) : (
          <div className="py-1">
            {filteredFonts.map((font) => {
              const isSelected = font.family === currentFontFamily;
              const isLoading = loadingFonts.has(font.id);
              const isLoaded = loadedFonts.has(font.id) || font.source === 'system';

              return (
                <button
                  key={font.id}
                  onClick={() => handleSelectFont(font)}
                  className={`w-full px-4 py-3 text-left transition-colors border-l-2 ${
                    isSelected
                      ? 'bg-orange-50 border-orange-500'
                      : 'border-transparent hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-800">{font.name}</span>
                    {isLoading && <Loader2 className="w-3 h-3 text-gray-400 animate-spin" />}
                    {isLoaded && !isLoading && font.source === 'google' && (
                      <span className="w-2 h-2 bg-green-400 rounded-full" />
                    )}
                  </div>
                  <p
                    className="text-lg text-gray-600 truncate"
                    style={{ fontFamily: isLoaded ? font.family : 'system-ui' }}
                  >
                    字体预览 Sample Text
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">{font.category}</span>
                    <span className="text-xs text-gray-300">·</span>
                    <span className="text-xs text-gray-400">
                      {font.source === 'google' ? 'Google' : font.source === 'local' ? '本地' : '系统'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200">
        <input
          ref={fileInputRef}
          type="file"
          accept=".ttf,.otf,.woff,.woff2"
          multiple
          onChange={(e) => handleUpload(e.target.files)}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm rounded-md hover:bg-gray-800 transition-colors"
        >
          <Upload className="w-4 h-4" />
          上传本地字体
        </button>
      </div>
    </div>
  );
};
