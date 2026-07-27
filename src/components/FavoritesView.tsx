import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { Ad } from '../types';
import { AdCard } from './AdCard';

interface FavoritesViewProps {
  favoriteAds: Ad[];
  onToggleFavorite: (adId: string) => void;
  onSelectAd: (ad: Ad) => void;
  onBackToHome: () => void;
  onOpenChatWithAd?: (ad: Ad) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteAds,
  onToggleFavorite,
  onSelectAd,
  onBackToHome,
  onOpenChatWithAd
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 dir-rtl text-slate-100">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#222222] pb-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={onBackToHome}
            className="p-2 bg-[#181818] hover:bg-[#222] text-slate-300 rounded-xl transition border border-[#2a2a2a]"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
              <span>إعلاناتك المفضلة</span>
            </h1>
            <p className="text-xs text-slate-400 font-semibold">
              الإعلانات التي قمت بحفظها للمتابعة والتواصل لاحقاً ({favoriteAds.length})
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Saved Ads */}
      {favoriteAds.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favoriteAds.map((ad) => (
            <AdCard
              key={ad.id}
              ad={ad}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onSelectAd={onSelectAd}
              onOpenChatWithAd={onOpenChatWithAd}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#141414] border border-[#262626] rounded-2xl p-12 text-center space-y-3 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 mx-auto flex items-center justify-center border border-rose-500/20">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-base font-black text-white">لا توجد إعلانات مفضلة بعد</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            تصفح إعلانات السيارات، العقارات، والأجهزة واضغط على أيقونة القلب لحفظ الإعلانات التي تثير اهتمامك هنا.
          </p>
          <button
            onClick={onBackToHome}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-6 py-2.5 rounded-xl transition inline-block mt-2 shadow-md"
          >
            تصفح الإعلانات الآن
          </button>
        </div>
      )}

    </div>
  );
};
