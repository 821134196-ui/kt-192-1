import React, { useState } from 'react';
import { Type, AlignLeft, Hash, MoveVertical, ChevronRight, Eye } from 'lucide-react';
import { Slider } from '@/components/ui/Slider';
import { Collapsible } from '@/components/ui/Collapsible';
import { Select } from '@/components/ui/Select';
import { usePairingStore } from '@/stores/pairingStore';
import { useCompareStore } from '@/stores/compareStore';
import { useFontStore } from '@/stores/fontStore';
import { calculateReadability, getReadabilitySummary } from '@/modules/readability';
import type { TypographyProps } from '@/types';

interface PropertyPanelProps {
  onOpenFontSelector: (target: 'heading' | 'body' | 'caption') => void;
}

export const PropertyPanel: React.FC<PropertyPanelProps> = ({ onOpenFontSelector }) => {
  const { currentPairing, updateHeadingProps, updateBodyProps, updateCaptionProps } = usePairingStore();
  const { isCompareMode, activePairing, updateHeadingProps: updateCompareHeading, updateBodyProps: updateCompareBody, updateCaptionProps: updateCompareCaption, pairingA, pairingB } = useCompareStore();
  const { availableFonts, loadedFonts } = useFontStore();

  const [expandedSection, setExpandedSection] = useState<string | null>('heading');

  const pairing = isCompareMode ? (activePairing === 'A' ? pairingA : pairingB) : currentPairing;

  const handleUpdateHeading = (props: Partial<TypographyProps>) => {
    if (isCompareMode) {
      updateCompareHeading(activePairing, props);
    } else {
      updateHeadingProps(props);
    }
  };

  const handleUpdateBody = (props: Partial<TypographyProps>) => {
    if (isCompareMode) {
      updateCompareBody(activePairing, props);
    } else {
      updateBodyProps(props);
    }
  };

  const handleUpdateCaption = (props: Partial<TypographyProps>) => {
    if (isCompareMode) {
      updateCompareCaption(activePairing, props);
    } else {
      updateCaptionProps(props);
    }
  };

  const fontOptions = availableFonts
    .filter((f) => loadedFonts.has(f.id) || f.source === 'system')
    .map((f) => ({ value: f.family, label: f.name }));

  const readability = calculateReadability(pairing.body);
  const readabilityStatus = getReadabilitySummary(readability);

  const statusColors = {
    good: 'text-green-600 bg-green-50 border-green-200',
    ok: 'text-amber-600 bg-amber-50 border-amber-200',
    poor: 'text-red-600 bg-red-50 border-red-200',
  };

  const statusLabels = {
    good: '良好',
    ok: '一般',
    poor: '待优化',
  };

  return (
    <div className="h-full flex flex-col bg-white border-l border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-800">排版属性</h3>
        {isCompareMode && (
          <span className="text-xs text-orange-600 mt-1">
            正在编辑方案 {activePairing}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <TypographySection
          title="标题字体"
          icon={<Type className="w-4 h-4" />}
          typography={pairing.heading}
          fontOptions={fontOptions}
          onFontClick={() => onOpenFontSelector('heading')}
          onUpdate={handleUpdateHeading}
          isHeading={true}
          isExpanded={expandedSection === 'heading'}
          onToggle={() => setExpandedSection(expandedSection === 'heading' ? null : 'heading')}
        />

        <TypographySection
          title="正文字体"
          icon={<AlignLeft className="w-4 h-4" />}
          typography={pairing.body}
          fontOptions={fontOptions}
          onFontClick={() => onOpenFontSelector('body')}
          onUpdate={handleUpdateBody}
          isHeading={false}
          isExpanded={expandedSection === 'body'}
          onToggle={() => setExpandedSection(expandedSection === 'body' ? null : 'body')}
        />

        <TypographySection
          title="辅助文字"
          icon={<Hash className="w-4 h-4" />}
          typography={pairing.caption}
          fontOptions={fontOptions}
          onFontClick={() => onOpenFontSelector('caption')}
          onUpdate={handleUpdateCaption}
          isHeading={false}
          isExpanded={expandedSection === 'caption'}
          onToggle={() => setExpandedSection(expandedSection === 'caption' ? null : 'caption')}
        />

        <div className="p-4 border-b border-gray-200">
          <Collapsible title="可读性分析" icon={<Eye className="w-4 h-4" />} defaultOpen={true}>
            <div className="space-y-3 mt-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">整体评估</span>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[readabilityStatus]}`}>
                  {statusLabels[readabilityStatus]}
                </span>
              </div>

              <div className="space-y-2 pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">字号</span>
                  <span className={readability.fontSize.status === 'good' ? 'text-green-600' : readability.fontSize.status === 'ok' ? 'text-amber-600' : 'text-red-600'}>
                    {readability.fontSize.value}px
                  </span>
                </div>
                <p className="text-xs text-gray-400">{readability.fontSize.tip}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">行高</span>
                  <span className={readability.lineHeight.status === 'good' ? 'text-green-600' : readability.lineHeight.status === 'ok' ? 'text-amber-600' : 'text-red-600'}>
                    {readability.lineHeight.value}
                  </span>
                </div>
                <p className="text-xs text-gray-400">{readability.lineHeight.tip}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">段落长度</span>
                  <span className={readability.lineLength.status === 'good' ? 'text-green-600' : readability.lineLength.status === 'ok' ? 'text-amber-600' : 'text-red-600'}>
                    约 {readability.lineLength.value} 字符/行
                  </span>
                </div>
                <p className="text-xs text-gray-400">{readability.lineLength.tip}</p>
              </div>
            </div>
          </Collapsible>
        </div>
      </div>
    </div>
  );
};

interface TypographySectionProps {
  title: string;
  icon: React.ReactNode;
  typography: TypographyProps;
  fontOptions: { value: string; label: string }[];
  onFontClick: () => void;
  onUpdate: (props: Partial<TypographyProps>) => void;
  isHeading: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}

const TypographySection: React.FC<TypographySectionProps> = ({
  title,
  icon,
  typography,
  onFontClick,
  onUpdate,
  isHeading,
  isExpanded,
  onToggle,
}) => {
  const fontSizeRange = isHeading ? { min: 12, max: 120 } : { min: 10, max: 32 };
  const lineHeightRange = isHeading ? { min: 1, max: 2 } : { min: 1.2, max: 2.5 };
  const letterSpacingRange = isHeading ? { min: -0.1, max: 0.2 } : { min: -0.05, max: 0.2 };

  return (
    <div className="border-b border-gray-200">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between py-3 px-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-gray-500">{icon}</span>
          <span className="text-sm font-medium text-gray-700">{title}</span>
        </div>
        <ChevronRight
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-4 space-y-4">
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">字体系列</label>
            <button
              onClick={onFontClick}
              className="w-full flex items-center justify-between px-3 py-2 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition-colors text-sm text-left"
              style={{ fontFamily: typography.fontFamily }}
            >
              <span className="text-gray-800 truncate">{typography.fontFamily.replace(/"/g, '')}</span>
              <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0 ml-2" />
            </button>
          </div>

          <Slider
            label="字号"
            value={typography.fontSize}
            min={fontSizeRange.min}
            max={fontSizeRange.max}
            step={1}
            unit="px"
            onChange={(v) => onUpdate({ fontSize: v })}
          />

          <Slider
            label="行高"
            value={typography.lineHeight}
            min={lineHeightRange.min}
            max={lineHeightRange.max}
            step={0.05}
            unit=""
            onChange={(v) => onUpdate({ lineHeight: parseFloat(v.toFixed(2)) })}
          />

          <Slider
            label="字间距"
            value={typography.letterSpacing}
            min={letterSpacingRange.min}
            max={letterSpacingRange.max}
            step={0.01}
            unit="em"
            onChange={(v) => onUpdate({ letterSpacing: parseFloat(v.toFixed(3)) })}
          />

          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">字重</label>
            <div className="grid grid-cols-4 gap-1">
              {[300, 400, 500, 600, 700, 800, 900].map((weight) => (
                <button
                  key={weight}
                  onClick={() => onUpdate({ fontWeight: weight })}
                  className={`py-1.5 text-xs rounded transition-colors ${
                    typography.fontWeight === weight
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  style={{ fontWeight: weight }}
                >
                  {weight}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                onUpdate({ fontStyle: typography.fontStyle === 'italic' ? 'normal' : 'italic' })
              }
              className={`flex-1 py-1.5 text-xs rounded transition-colors ${
                typography.fontStyle === 'italic'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={{ fontStyle: 'italic' }}
            >
              斜体
            </button>
            <button
              onClick={() =>
                onUpdate({
                  textTransform: typography.textTransform === 'uppercase' ? 'none' : 'uppercase',
                })
              }
              className={`flex-1 py-1.5 text-xs rounded transition-colors ${
                typography.textTransform === 'uppercase'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={{ textTransform: 'uppercase' }}
            >
              大写
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
