import React from 'react';
import { User, PlusCircle, Trash2, CheckCircle, ArrowRight } from 'lucide-react';
import { Ad } from '../types';

interface MyAdsViewProps {
  userAds: Ad[];
  onOpenPostModal: () => void;
  onToggleStatus: (adId: string) => void;
  onDeleteAd: (adId: string) => void;
  onSelectAd: (ad: Ad) => void;
  onBackToHome: () => void;
}

export const MyAdsView: React.FC<MyAdsViewProps> = ({
  userAds,
  onOpenPostModal,
  onToggleStatus,
  onDeleteAd,
  onSelectAd,
  onBackToHome
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 dir-rtl text-slate-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222222] pb-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={onBackToHome}
            className="p-2 bg-[#181818] hover:bg-[#222] text-slate-300 rounded-xl transition border border-[#2a2a2a]"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <User className="w-6 h-6 text-amber-400" />
              <span>إعلاناتي المنشورة</span>
            </h1>
            <p className="text-xs text-slate-400 font-semibold">
              لوحة التحكم لإدارة وتعديل وحالة إعلاناتك الخاصة ({userAds.length})
            </p>
          </div>
        </div>

        <button
          onClick={onOpenPostModal}
          className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl shadow-md transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>أضف إعلان جديد</span>
        </button>
      </div>

      {/* User Ads Table / List */}
      {userAds.length > 0 ? (
        <div className="space-y-4">
          {userAds.map((ad) => (
            <div
              key={ad.id}
              className="bg-[#141414] border border-[#262626] rounded-2xl p-4 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-amber-500/40 transition"
            >
              <div className="flex items-center gap-4 cursor-pointer" onClick={() => onSelectAd(ad)}>
                <img
                  src={ad.photos[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'}
                  alt={ad.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#333]"
                />

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#222] text-slate-300 font-bold text-[10px] px-2 py-0.5 rounded-md border border-[#333]">
                      {ad.categoryName}
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                      ad.status === 'active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    }`}>
                      {ad.status === 'active' ? 'نشط ومعروض' : 'تم البيع'}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-sm hover:text-amber-400 transition">
                    {ad.title}
                  </h3>

                  <div className="text-xs font-black text-amber-400">
                    {new Intl.NumberFormat('ar-SY').format(ad.priceSYP)} <span className="text-[10px] text-amber-300/80 font-bold">ل.س</span>
                    {ad.priceUSD && <span className="text-emerald-400 font-bold text-[11px] mr-2">(${ad.priceUSD})</span>}
                  </div>

                  <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-3">
                    <span>📍 {ad.governorate} - {ad.cityDistrict}</span>
                    <span>👁️ {ad.views} مشاهدة</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-[#222] justify-end">
                <button
                  onClick={() => onToggleStatus(ad.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                    ad.status === 'active'
                      ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                  }`}
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>{ad.status === 'active' ? 'تحديد كـ "تم البيع"' : 'إعادة التنشيط'}</span>
                </button>

                <button
                  onClick={() => onDeleteAd(ad.id)}
                  className="p-2 rounded-xl bg-[#222] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-[#333] transition"
                  title="حذف الإعلان"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[#141414] border border-[#262626] rounded-2xl p-12 text-center space-y-3 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-400 mx-auto flex items-center justify-center border border-amber-500/20">
            <User className="w-8 h-8" />
          </div>
          <h3 className="text-base font-black text-white">لم تقم بنشر أي إعلان بعد</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            يمكنك نشر إعلانات سياراتك، عقاراتك، أو أجهزة الطاقة الشمسية مجاناً ليصل إعلانك لآلاف المشترين السوريين فوراً.
          </p>
          <button
            onClick={onOpenPostModal}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-6 py-2.5 rounded-xl transition inline-block mt-2 shadow-md"
          >
            + انشر إعلانك الأول الآن
          </button>
        </div>
      )}

    </div>
  );
};
