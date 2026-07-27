import React from 'react';
import { 
  Heart, 
  MapPin, 
  Phone, 
  MessageCircle, 
  MessageSquare,
  Eye, 
  Sparkles, 
  Clock, 
  Tag
} from 'lucide-react';
import { Ad } from '../types';

interface AdCardProps {
  ad: Ad;
  isFavorite: boolean;
  onToggleFavorite: (adId: string) => void;
  onSelectAd: (ad: Ad) => void;
  onOpenChatWithAd?: (ad: Ad) => void;
}

export const AdCard: React.FC<AdCardProps> = ({
  ad,
  isFavorite,
  onToggleFavorite,
  onSelectAd,
  onOpenChatWithAd
}) => {
  // Format price in SYP with localized digits or clear formatting
  const formattedSYP = new Intl.NumberFormat('ar-SY').format(ad.priceSYP);

  // Time ago format helper
  const getTimeAgo = (isoString: string) => {
    const diffHours = Math.floor((new Date().getTime() - new Date(isoString).getTime()) / (1000 * 60 * 60));
    if (diffHours < 1) return 'منذ دقائق';
    if (diffHours < 24) return `منذ ${diffHours} ساعة`;
    const diffDays = Math.floor(diffHours / 24);
    return `منذ ${diffDays} يوم`;
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const cleanPhone = ad.sellerWhatsApp.replace(/[^0-9]/g, '');
    const message = encodeURIComponent(`مرحباً، أستفسر عن إعلانك: "${ad.title}" المعروض في موقع إعلانات سوريا.`);
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  const handleChatClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onOpenChatWithAd) {
      onOpenChatWithAd(ad);
    }
  };

  return (
    <div 
      onClick={() => onSelectAd(ad)}
      className="group bg-[#141414] rounded-2xl border border-[#262626] overflow-hidden shadow-lg hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10 hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex flex-col justify-between relative dir-rtl"
    >
      {/* Top Image Container */}
      <div className="relative aspect-4/3 w-full bg-[#1e1e1e] overflow-hidden">
        <img
          src={ad.photos[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'}
          alt={ad.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Featured Badge */}
        {ad.isFeatured && (
          <div className="absolute top-2 right-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[11px] px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
            <Sparkles className="w-3 h-3 fill-slate-950" />
            <span>إعلان مميز</span>
          </div>
        )}

        {/* Category Tag */}
        <div className="absolute top-2 left-2 bg-[#0c0c0c]/80 backdrop-blur-md text-amber-300 border border-[#333] font-bold text-[10px] px-2 py-0.5 rounded-md">
          {ad.categoryName}
        </div>

        {/* Favorite Star Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(ad.id);
          }}
          className={`absolute bottom-2 left-2 p-2 rounded-full backdrop-blur-md transition shadow-md ${
            isFavorite 
              ? 'bg-rose-500 text-white' 
              : 'bg-[#121212]/80 text-slate-300 hover:bg-[#1f1f1f] hover:text-rose-400 border border-[#333]'
          }`}
          title={isFavorite ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
        </button>

        {/* Sold Badge Overlay */}
        {ad.status === 'sold' && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center">
            <span className="bg-rose-600 text-white font-black text-sm px-4 py-1.5 rounded-xl rotate-12 shadow-lg">
              تم البيع
            </span>
          </div>
        )}
      </div>

      {/* Card Details Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        {/* Title */}
        <div>
          <h3 className="font-bold text-slate-100 text-sm sm:text-base line-clamp-2 leading-snug group-hover:text-amber-400 transition-colors">
            {ad.title}
          </h3>
          
          {/* Location & Time */}
          <div className="flex items-center justify-between text-slate-400 text-[11px] mt-2">
            <div className="flex items-center gap-1 text-amber-400 font-semibold">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-amber-400" />
              <span>{ad.governorate} • {ad.cityDistrict}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-500">
              <Clock className="w-3 h-3" />
              <span>{getTimeAgo(ad.createdAt)}</span>
            </div>
          </div>
        </div>

        {/* Condition & Features Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="bg-[#1f1f1f] text-slate-300 font-semibold text-[10px] px-2 py-0.5 rounded-md border border-[#333]">
            {ad.condition}
          </span>
          {ad.isNegotiable && (
            <span className="bg-emerald-500/10 text-emerald-400 font-bold text-[10px] px-2 py-0.5 rounded-md border border-emerald-500/30">
              قابل للتفاوض
            </span>
          )}
          {ad.isUserOwned && (
            <span className="bg-amber-500/10 text-amber-300 font-bold text-[10px] px-2 py-0.5 rounded-md border border-amber-500/30">
              إعلانك
            </span>
          )}
        </div>

        {/* Price & Direct Actions */}
        <div className="pt-2.5 border-t border-[#222222] flex items-end justify-between gap-2">
          <div>
            {ad.priceSYP > 0 ? (
              <div>
                <div className="text-base sm:text-lg font-black text-amber-400 tracking-tight">
                  {formattedSYP} <span className="text-xs font-bold text-amber-300/80">ل.س</span>
                </div>
                {ad.priceUSD && (
                  <div className="text-[11px] font-bold text-slate-400 -mt-0.5">
                    يعادل <span className="text-emerald-400 font-extrabold">${ad.priceUSD.toLocaleString('en-US')}</span>
                  </div>
                )}
              </div>
            ) : (
              <span className="text-xs font-extrabold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/30">
                السعر حسب الاتفاق
              </span>
            )}
          </div>

          {/* Action Buttons: Chat & WhatsApp */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleChatClick}
              className="p-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 transition border border-amber-500/30 flex items-center gap-1 text-xs font-bold"
              title="محادثة فورية مع البائع"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">دردش</span>
            </button>

            <button
              onClick={handleWhatsAppClick}
              className="p-2 rounded-xl bg-emerald-600/15 hover:bg-emerald-600 text-emerald-400 hover:text-white transition border border-emerald-500/30 flex items-center gap-1 text-xs font-bold"
              title="تواصل سريع عبر الواتساب"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
