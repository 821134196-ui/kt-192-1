import React, { useMemo } from 'react';
import type { SceneProps } from '@/types';

export const ArticleScene: React.FC<SceneProps> = ({ pairing, sampleText }) => {
  const title = sampleText?.title || '字体排版的艺术与科学';
  const subtitle = sampleText?.subtitle || '如何选择合适的字体组合';
  const body = sampleText?.body || '字体排版是设计中最基础也最重要的元素之一。好的排版能让读者沉浸在内容中，而差的排版则会让读者分心。\n\n选择字体组合时，需要考虑多个因素：字体的气质是否匹配、字号层级是否清晰、可读性是否良好等。标题字体通常选择有个性的展示字体，而正文字体则需要注重长时间阅读的舒适度。\n\n行高也是影响可读性的重要因素。对于正文来说，1.5 到 1.75 倍的行高通常是最佳选择。太窄的行高会让文字拥挤，太宽的行高则会让读者难以找到下一行。';
  const caption = sampleText?.caption || '阅读时间：约 3 分钟';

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

  const paragraphs = body.split('\n\n');

  return (
    <div className="w-full h-full bg-white p-12 overflow-auto">
      <article className="max-w-xl mx-auto">
        <p style={captionStyle} className="text-gray-400 mb-4">
          {caption}
        </p>
        <h1 style={headingStyle} className="text-gray-900 mb-3">
          {title}
        </h1>
        <p style={{ ...bodyStyle, fontSize: `${parseInt(bodyStyle.fontSize) + 2}px` }} className="text-gray-600 mb-10">
          {subtitle}
        </p>
        <div className="w-16 h-0.5 bg-gray-900 mb-10" />
        <div className="space-y-6">
          {paragraphs.map((p, i) => (
            <p key={i} style={bodyStyle} className="text-gray-700">
              {p}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
};
