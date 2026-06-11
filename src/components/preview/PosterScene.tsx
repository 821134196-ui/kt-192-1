import React, { useMemo } from 'react';
import type { SceneProps } from '@/types';

export const PosterScene: React.FC<SceneProps> = ({ pairing, sampleText }) => {
  const title = sampleText?.title || '设计之美';
  const subtitle = sampleText?.subtitle || '探索字体与排版的艺术';
  const body = sampleText?.body || '好的排版不仅仅是让文字可读，更是一种视觉语言的表达。每一个字符、每一行间距都在诉说着故事。';
  const caption = sampleText?.caption || 'Typography Matters';

  const headingStyle = useMemo(
    () => ({
      fontFamily: pairing.heading.fontFamily,
      fontSize: `${pairing.heading.fontSize}px`,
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
    <div
      className="w-full h-full bg-white flex flex-col justify-between p-10"
      style={{ aspectRatio: '2/3' }}
    >
      <div>
        <p style={captionStyle} className="text-gray-400 mb-8">
          {caption}
        </p>
        <h1 style={headingStyle} className="text-gray-900 mb-4">
          {title}
        </h1>
        <p style={bodyStyle} className="text-gray-500 text-lg">
          {subtitle}
        </p>
      </div>

      <div>
        <p style={bodyStyle} className="text-gray-700 leading-relaxed">
          {body}
        </p>
      </div>

      <div className="flex items-center justify-between pt-8 border-t border-gray-200">
        <p style={captionStyle} className="text-gray-400">
          2024.06
        </p>
        <div className="w-12 h-1 bg-gray-900" />
      </div>
    </div>
  );
};
