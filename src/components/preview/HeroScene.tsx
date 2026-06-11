import React, { useMemo } from 'react';
import type { SceneProps } from '@/types';

export const HeroScene: React.FC<SceneProps> = ({ pairing, sampleText }) => {
  const preTitle = sampleText?.caption || '品牌设计工作室';
  const titleLine1 = sampleText?.title || '打造令人难忘的';
  const titleLine2 = sampleText?.subtitle || '数字体验';
  const body = sampleText?.body || '我们相信好的设计能够改变世界。从字体选择到交互细节，每一个像素都经过精心打磨。';

  const headingStyle = useMemo(
    () => ({
      fontFamily: pairing.heading.fontFamily,
      fontSize: `${pairing.heading.fontSize * 1.8}px`,
      lineHeight: pairing.heading.lineHeight,
      letterSpacing: `${pairing.heading.letterSpacing}em`,
      fontWeight: pairing.heading.fontWeight,
      fontStyle: pairing.heading.fontStyle,
      textTransform: pairing.heading.textTransform,
    }),
    [pairing.heading]
  );

  const bodyStyle = useMemo(
    () => ({
      fontFamily: pairing.body.fontFamily,
      fontSize: `${pairing.body.fontSize}px`,
      lineHeight: pairing.body.lineHeight,
      letterSpacing: `${pairing.body.letterSpacing}em`,
      fontWeight: pairing.body.fontWeight,
      fontStyle: pairing.body.fontStyle,
    }),
    [pairing.body]
  );

  const captionStyle = useMemo(
    () => ({
      fontFamily: pairing.caption.fontFamily,
      fontSize: `${pairing.caption.fontSize}px`,
      lineHeight: pairing.caption.lineHeight,
      letterSpacing: `${pairing.caption.letterSpacing}em`,
      fontWeight: pairing.caption.fontWeight,
      fontStyle: pairing.caption.fontStyle,
      textTransform: pairing.caption.textTransform,
    }),
    [pairing.caption]
  );

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center">
      <div className="w-full max-w-xl mx-auto px-12">
        <p style={captionStyle} className="text-orange-600 mb-6 font-medium">
          {preTitle}
        </p>
        <h1 style={headingStyle} className="text-gray-900 mb-6 leading-tight">
          {titleLine1}
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">
            {titleLine2}
          </span>
        </h1>
        <p style={{ ...bodyStyle, fontSize: `${parseInt(bodyStyle.fontSize) + 2}px` }} className="text-gray-600 mb-10 max-w-md">
          {body}
        </p>
        <div className="flex gap-4">
          <button
            style={bodyStyle}
            className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
          >
            开始探索
          </button>
          <button
            style={bodyStyle}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            了解更多
          </button>
        </div>
      </div>
    </div>
  );
};
