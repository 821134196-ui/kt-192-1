import React from 'react';
import { X, Trash2, Heart, Clock } from 'lucide-react';
import { useFavoritesStore } from '@/stores/favoritesStore';
import { usePairingStore } from '@/stores/pairingStore';
import { useCompareStore } from '@/stores/compareStore';

export const FavoritesDrawer: React.FC = () => {
  const { favorites, isDrawerOpen, setDrawerOpen, removeFavorite, clearFavorites } = useFavoritesStore();
  const { importPairing } = usePairingStore();
  const { isCompareMode, activePairing, syncFromCurrentPairing } = useCompareStore();

  const handleLoadPairing = (pairing: any) => {
    if (isCompareMode) {
      syncFromCurrentPairing(activePairing, pairing);
    } else {
      importPairing(pairing);
    }
    setDrawerOpen(false);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!isDrawerOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity"
        onClick={() => setDrawerOpen(false)}
      />
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-current" />
            <h3 className="font-semibold text-gray-800">我的收藏</h3>
            <span className="text-xs text-gray-400">({favorites.length})</span>
          </div>
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8">
              <Heart className="w-12 h-12 mb-3 opacity-20" />
              <p className="text-sm">暂无收藏方案</p>
              <p className="text-xs mt-1">点击工具栏的爱心按钮收藏</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {favorites.map((pairing) => (
                <div
                  key={pairing.id}
                  className="p-3 hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <button
                      onClick={() => handleLoadPairing(pairing)}
                      className="flex-1 text-left"
                    >
                      <p className="text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                        {pairing.name}
                      </p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" />
                        <span>{formatDate(pairing.createdAt)}</span>
                      </div>
                    </button>
                    <button
                      onClick={() => removeFavorite(pairing.id)}
                      className="p-1 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex gap-2 text-xs">
                    <span
                      className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded truncate max-w-[40%]"
                      style={{ fontFamily: pairing.heading.fontFamily }}
                      title={pairing.heading.fontFamily}
                    >
                      标题
                    </span>
                    <span
                      className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded truncate max-w-[40%]"
                      style={{ fontFamily: pairing.body.fontFamily }}
                      title={pairing.body.fontFamily}
                    >
                      正文
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {favorites.length > 0 && (
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => {
                if (confirm('确定要清空所有收藏吗？')) {
                  clearFavorites();
                }
              }}
              className="w-full text-xs text-gray-400 hover:text-red-500 transition-colors"
            >
              清空全部收藏
            </button>
          </div>
        )}
      </div>
    </>
  );
};
