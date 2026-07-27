import React from 'react';
import { 
  X, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Calendar, 
  Star, 
  ShieldCheck, 
  Package, 
  Award, 
  Building2 
} from 'lucide-react';
import { Ad } from '../types';
import { AdCard } from './AdCard';

interface SellerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  sellerName: string;
  sellerPhone: string;
  sellerWhatsApp: string;
  governorate: string;
  allAds: Ad[];
  favorites: string[];
  onToggleFavorite: (adId: string) => void;
  onSelectAd: (ad: Ad) => void;
  onOpenChatWithAd: (ad: Ad) => void;
}

export const SellerProfileModal: React.FC<SellerProfileModalProps> = ({
  isOpen,
  onClose,
  sellerName,
  sellerPhone,
  sellerWhatsApp,
  governorate,
  allAds,
  favorites,
  onToggleFavorite,
  onSelectAd,
  onOpenChatWithAd
}) => {
  if (!isOpen) return null;

  // Filter ads posted by this seller
  const sellerAds = allAds.filter((ad) => ad.sellerName === sellerName);

  const handleWhatsApp = () => {
    const cleanPhone = sellerWhatsApp.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(`مرحباً ${sellerName}، أتواصل معك عبر موقع إعلانات سوريا.`)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md dir-rtl animate-in fade-in duration-200">
      <div className="bg-[#12141c] border border-slate-800 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header Cover Banner */}
        <div className="relative h-28 sm:h-36 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-900 p-4 flex items-start justify-between">
          <div className="flex items-center gap-2 bg-slate-950/60 backdrop-blur-md text-amber-300 font-bold text-xs px-3 py-1 rounded-full border border-amber-500/30">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>بائع معتمد وموثوق</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-950/60 text-slate-200 hover:bg-slate-950 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Card Body */}
        <div className="px-5 sm:px-6 relative -mt-12 mb-4 flex-1 overflow-y-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-slate-900 border-4 border-[#12141c] flex items-center justify-center text-amber-400 text-2xl font-black shadow-xl">
                {sellerName.charAt(0)}
              </div>
              <div className="space-y-1 pb-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-black text-slate-100">
                    {sellerName}
                  </h2>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-500/20" title="حساب موثق بالهاتف" />
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold">
                  <span className="flex items-center gap-1 text-amber-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{governorate}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>عضو منذ 2024</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Seller Quick Stats */}
            <div className="flex items-center gap-3 bg-slate-900/90 p-3 rounded-2xl border border-slate-800">
              <div className="text-center px-2">
                <div className="flex items-center justify-center gap-1 text-amber-400 font-black text-sm">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>4.9</span>
                </div>
                <div className="text-[10px] text-slate-400">التقييم (48)</div>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div className="text-center px-2">
                <div className="font-black text-slate-200 text-sm">
                  {sellerAds.length}
                </div>
                <div className="text-[10px] text-slate-400">إعلان نشط</div>
              </div>
            </div>
          </div>

          {/* Contact Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={`tel:${sellerPhone}`}
              className="bg-slate-900 hover:bg-slate-800 text-amber-300 font-extrabold text-xs sm:text-sm py-3 px-4 rounded-2xl border border-slate-700 hover:border-amber-500/40 transition flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>اتصال هاتف ({sellerPhone})</span>
            </a>

            <button
              onClick={handleWhatsApp}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm py-3 px-4 rounded-2xl transition shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>واتساب مباشر</span>
            </button>
          </div>

          {/* Seller Active Listings Section */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-slate-200 text-base flex items-center gap-2">
                <Package className="w-5 h-5 text-amber-400" />
                <span>جميع إعلانات {sellerName} ({sellerAds.length})</span>
              </h3>
            </div>

            {sellerAds.length === 0 ? (
              <div className="bg-slate-900/50 p-8 text-center rounded-2xl border border-slate-800 text-slate-400 text-xs">
                لا توجد إعلانات أخرى حالياً لهذا البائع.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sellerAds.map((ad) => (
                  <AdCard
                    key={ad.id}
                    ad={ad}
                    isFavorite={favorites.includes(ad.id)}
                    onToggleFavorite={onToggleFavorite}
                    onSelectAd={(selected) => {
                      onClose();
                      onSelectAd(selected);
                    }}
                    onOpenChatWithAd={onOpenChatWithAd}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
