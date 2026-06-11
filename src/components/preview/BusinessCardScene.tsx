import React, { useMemo } from 'react';
import type { SceneProps } from '@/types';

export const BusinessCardScene: React.FC<SceneProps> = ({ pairing, sampleText }) => {
  const name = sampleText?.title || '张三';
  const title = sampleText?.subtitle || '高级产品设计师';
  const bio = sampleText?.body || '专注于用户体验设计与品牌视觉设计';
  const contact = sampleText?.caption || 'hello@example.com';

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
    <div className="w-full h-full bg-white flex flex-col justify-between p-8 shadow-sm">
      <div>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 style={headingStyle} className="text-gray-900">
              {name}
            </h2>
            <p style={{ ...bodyStyle, fontSize: `${parseInt(bodyStyle.fontSize) - 2}px` }} className="text-gray-500 mt-1">
              {title}
            </p>
          </div>
          <div className="w-10 h-10 bg-gray-900 rounded-sm flex items-center justify-center">
            <span style={captionStyle} className="text-white text-xs">
              LOGO
            </span>
          </div>
        </div>
      </div>
      
      <div>
        <p style={{ ...bodyStyle, fontSize: `${parseInt(bodyStyle.fontSize) - 1}px` }} className="text-gray-600 mb-4">
          {bio}
        </p>
        <div className="pt-4 border-t border-gray-100">
          <p style={captionStyle} className="text-gray-400">
            {contact}
          </p>
        </div>
      </div>
    </div>
  );
};
