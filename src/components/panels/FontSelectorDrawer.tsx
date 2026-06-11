import React from 'react';
import { X } from 'lucide-react';
import { FontPanel } from '@/components/panels/FontPanel';

interface FontSelectorDrawerProps {
  isOpen: boolean;
  targetType: 'heading' | 'body' | 'caption';
  onClose: () => void;
  onSelectFont?: (fontFamily: string, target: 'heading' | 'body' | 'caption') => void;
}

export const FontSelectorDrawer: React.FC<FontSelectorDrawerProps> = ({
  isOpen,
  targetType,
  onClose,
  onSelectFont,
}) => {
  if (!isOpen) return null;

  const handleSelectFont = (fontFamily: string, target: 'heading' | 'body' | 'caption') => {
    if (onSelectFont) {
      onSelectFont(fontFamily, target);
    }
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 z-40 transition-opacity"
        onClick={onClose}
      />
      <div className="fixed left-0 top-0 h-full w-72 bg-white shadow-2xl z-50 flex flex-col animate-slide-in-left">
        <FontPanel defaultTarget={targetType} onClose={onClose} onSelectFont={handleSelectFont} />
      </div>
    </>
  );
};
