import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Phone, 
  MessageCircle, 
  MessageSquare,
  Heart, 
  Share2, 
  ShieldAlert, 
  CheckCircle2, 
  Sparkles, 
  UserCheck, 
  Send,
  Check
} from 'lucide-react';
import { Ad } from '../types';

interface AdDetailsModalProps {
  ad: Ad | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (adId: string) => void;
  relatedAds: Ad[];
  onSelectAd: (ad: Ad) => void;
  onOpenChatWithAd?: (ad: Ad, initialOffer?: string) => void;
  onOpenSellerProfile?: (sellerName: string, phone: string, whatsapp: string, governorate: string) => void;
}

export const AdDetailsModal: React.FC<AdDetailsModalProps> = ({
  ad,
  onClose,
  isFavorite,
  onToggleFavorite,
  relatedAds,
  onSelectAd,
  onOpenChatWithAd,
  onOpenSellerProfile
}) => {
  if (!ad) return null;

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  // AI Price Evaluation State
  const [evaluatingPrice, setEvaluatingPrice] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<{
    verdict?: string;
    reasoning?: string;
    suggestedMinUSD?: number;
    suggestedMaxUSD?: number;
  } | null>(null);

  // Custom offer amount state
  const [customOfferSYP, setCustomOfferSYP] = useState<string>('');
  const [showOfferInput, setShowOfferInput] = useState(false);

  const formattedSYP = new Intl.NumberFormat('ar-SY').format(ad.priceSYP);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleAiPriceEval = async () => {
    setEvaluatingPrice(true);
    try {
      const res = await fetch('/api/ai-price-evaluator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: ad.title,
          category: ad.categoryName,
          governorate: ad.governorate,
          condition: ad.condition,
          askingPriceSYP: ad.priceSYP,
          askingPriceUSD: ad.priceUSD
        })
      });
      const data = await res.json();
      setEvaluationResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setEvaluatingPrice(false);
    }
  };

  const handleSendOffer = () => {
    if (!customOfferSYP) return;
    const offerText = `مرحباً، أود تقديم عرض سعر لشراء "${ad.title}" بمبلغ ${Number(customOfferSYP).toLocaleString('ar-SY')} ل.س. هل السعر مناسب بالنسبة لك؟`;
    onClose();
    if (onOpenChatWithAd) {
      onOpenChatWithAd(ad, offerText);
    }
  };

  const cleanPhone = ad.sellerWhatsApp.replace(/[^0-9]/g, '');
  const waMessage = encodeURIComponent(`مرحباً ${ad.sellerName}، أنا مهتم بإعلانك: "${ad.title}" المعروض على موقع إعلانات سوريا.`);
  const waUrl = `https://wa.me/${cleanPhone}?text=${waMessage}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 dir-rtl">
      <div className="bg-[#121212] text-slate-100 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-[#2a2a2a] my-auto relative animate-fadeIn">
        
        {/* Sticky Header Bar */}
        <div className="sticky top-0 z-20 bg-[#181818]/95 backdrop-blur-md px-4 sm:px-6 py-3 border-b border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold px-2.5 py-1 rounded-lg">
              {ad.categoryName}
            </span>
            <span className="text-slate-600 text-xs hidden sm:inline">•</span>
            <span className="text-slate-400 text-xs font-semibold hidden sm:inline flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400 inline" />
              {ad.governorate} - {ad.cityDistrict}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(ad.id)}
              className={`p-2 rounded-xl border transition ${
                isFavorite
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                  : 'bg-[#222] border-[#333] text-slate-400 hover:bg-[#2a2a2a] hover:text-white'
              }`}
              title="حفظ في المفضلة"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-[#222] border border-[#333] text-slate-400 hover:bg-[#2a2a2a] hover:text-white transition"
              title="مشاركة الإعلان"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#222] text-slate-400 hover:bg-[#333] hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-4 sm:p-6 max-h-[82vh] overflow-y-auto space-y-6">
          
          {/* Main Grid: Gallery + Primary Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Gallery Column */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-[#181818] border border-[#2a2a2a]">
                <img
                  src={ad.photos[selectedPhotoIndex] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'}
                  alt={ad.title}
                  className="w-full h-full object-cover"
                />
                {ad.isFeatured && (
                  <div className="absolute top-3 right-3 bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-xl shadow-md flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> إعلان مميز
                  </div>
                )}
              </div>

              {/* Thumbnails strip */}
              {ad.photos.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {ad.photos.map((photo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedPhotoIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                        selectedPhotoIndex === idx ? 'border-amber-500 ring-2 ring-amber-500/30' : 'border-[#2e2e2e] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Seller Contact & Price Column */}
            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-white leading-snug">
                  {ad.title}
                </h1>

                {/* Price Display & AI Evaluation */}
                <div className="mt-3 p-4 bg-[#181818] border border-[#2c2c2c] rounded-2xl space-y-3">
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-amber-400">
                      {formattedSYP} <span className="text-sm font-extrabold text-amber-300/80">ليرة سورية</span>
                    </div>
                    {ad.priceUSD && (
                      <div className="text-xs font-bold text-slate-400 mt-1">
                        السعر بالدولار تقريباً: <span className="text-emerald-400 font-extrabold">${ad.priceUSD.toLocaleString('en-US')}</span>
                      </div>
                    )}
                    <div className="mt-2 flex items-center justify-between text-xs text-emerald-400 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>الحالة: {ad.condition} {ad.isNegotiable ? '• قابل للتفاوض' : ''}</span>
                      </div>
                    </div>
                  </div>

                  {/* AI Price Evaluation Action Button */}
                  {!evaluationResult ? (
                    <button
                      onClick={handleAiPriceEval}
                      disabled={evaluatingPrice}
                      className="w-full py-2 px-3 bg-gradient-to-r from-indigo-900/60 to-purple-900/60 hover:from-indigo-900 hover:to-purple-900 border border-indigo-500/40 text-indigo-200 hover:text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
                    >
                      <Sparkles className={`w-3.5 h-3.5 text-amber-400 ${evaluatingPrice ? 'animate-spin' : ''}`} />
                      <span>{evaluatingPrice ? 'جاري تقييم السعر بالذكاء الاصطناعي...' : 'تقييم مناسبة السعر بذكاء Gemini'}</span>
                    </button>
                  ) : (
                    <div className="p-3 bg-indigo-950/60 border border-indigo-500/40 rounded-xl text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-black text-amber-300">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          تقييم الذكاء الاصطناعي:
                        </span>
                        <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md border border-amber-500/30">
                          {evaluationResult.verdict || 'سعر مقبول'}
                        </span>
                      </div>
                      <p className="text-slate-300 leading-relaxed text-[11px]">
                        {evaluationResult.reasoning}
                      </p>
                      {evaluationResult.suggestedMinUSD && evaluationResult.suggestedMaxUSD && (
                        <div className="text-[10px] font-bold text-slate-400 pt-1 border-t border-indigo-800/60">
                          النطاق المتوقع بالدولار: <span className="text-emerald-400">${evaluationResult.suggestedMinUSD} - ${evaluationResult.suggestedMaxUSD}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Seller Box */}
                <div className="mt-4 p-4 rounded-2xl border border-[#2a2a2a] bg-[#161616] space-y-3">
                  <div 
                    onClick={() => {
                      if (onOpenSellerProfile) {
                        onClose();
                        onOpenSellerProfile(ad.sellerName, ad.sellerPhone, ad.sellerWhatsApp, ad.governorate);
                      }
                    }}
                    className="flex items-center justify-between cursor-pointer group/seller hover:bg-[#1f1f1f] p-2 rounded-xl transition -m-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-amber-500 text-slate-950 font-black text-lg flex items-center justify-center border border-amber-400">
                        {ad.sellerName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-extrabold text-white text-sm flex items-center gap-1.5 group-hover/seller:text-amber-400 transition-colors">
                          <span>{ad.sellerName}</span>
                          <UserCheck className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div className="text-[11px] text-slate-400 font-medium">
                          بائع موثوق في {ad.governorate} • انقر لمشاهدة بروفايل البائع
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Make an Offer Section */}
                  <div className="pt-2 border-t border-[#262626]">
                    {!showOfferInput ? (
                      <button
                        onClick={() => setShowOfferInput(true)}
                        className="w-full py-2 bg-[#222] hover:bg-[#2a2a2a] text-amber-300 border border-[#333] hover:border-amber-500/40 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>تقديم عرض سعر للبائع</span>
                      </button>
                    ) : (
                      <div className="space-y-2 animate-fadeIn">
                        <div className="text-[11px] font-bold text-slate-300">أدخل المبلغ المعروض بالليرة السورية:</div>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            value={customOfferSYP}
                            onChange={(e) => setCustomOfferSYP(e.target.value)}
                            placeholder={`مثال: ${Math.round(ad.priceSYP * 0.95)}`}
                            className="flex-1 bg-slate-900 border border-slate-700 text-slate-100 placeholder-slate-500 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500"
                          />
                          <button
                            onClick={handleSendOffer}
                            disabled={!customOfferSYP}
                            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3 py-2 rounded-xl transition disabled:opacity-50"
                          >
                            إرسال
                          </button>
                          <button
                            onClick={() => setShowOfferInput(false)}
                            className="text-slate-400 text-xs px-2"
                          >
                            إلغاء
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Direct Action Buttons */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      onClick={() => {
                        onClose();
                        if (onOpenChatWithAd) onOpenChatWithAd(ad);
                      }}
                      className="flex items-center justify-center gap-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs py-3 px-2 rounded-xl transition shadow-md"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>محادثة</span>
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs py-3 px-2 rounded-xl transition shadow-md"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>واتساب</span>
                    </a>

                    <a
                      href={`tel:${ad.sellerPhone}`}
                      className="flex items-center justify-center gap-1 bg-[#282828] hover:bg-[#333] text-white font-extrabold text-xs py-3 px-2 rounded-xl transition shadow-md border border-[#383838]"
                    >
                      <Phone className="w-4 h-4" />
                      <span>اتصال</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Description & Specifications Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-[#262626]">
            
            {/* Description Details */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-white mb-2">وصف الإعلان والتفاصيل:</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-[#161616] p-4 rounded-2xl border border-[#282828]">
                  {ad.description}
                </p>
              </div>

              {/* Specifications Table */}
              {ad.specs && ad.specs.length > 0 && (
                <div>
                  <h3 className="text-base font-extrabold text-white mb-2">المواصفات الفنية:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {ad.specs.map((spec, idx) => (
                      <div key={idx} className="bg-[#181818] p-2.5 rounded-xl border border-[#282828] text-xs flex justify-between">
                        <span className="font-semibold text-slate-400">{spec.label}:</span>
                        <span className="font-extrabold text-amber-300">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Safety Guidelines Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 text-amber-200 space-y-3">
                <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm border-b border-amber-500/20 pb-2">
                  <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>دليل التعامل الآمن في سوريا</span>
                </div>
                <ul className="text-xs space-y-2 text-slate-300 font-medium">
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>قم بمعاينة وفحص المنتج بنفسك في مكان عام ومزدحم قبل التسليم.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>تجنب تحويل أي عربون مالي إلكترونياً قبل المعاينة المباشرة.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>في العقارات والسيارات، افحص الطابو والأوراق الرسمية بنفسك.</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 bg-[#181818] rounded-xl border border-[#262626] text-[11px] text-slate-400 flex items-center justify-between">
                <span>رقم الإعلان: #{ad.id}</span>
                <span>تاريخ النشر: {new Date(ad.createdAt).toLocaleDateString('ar-SY')}</span>
              </div>
            </div>

          </div>

          {/* Related Ads in same category */}
          {relatedAds.length > 0 && (
            <div className="pt-6 border-t border-[#262626] space-y-3">
              <h3 className="text-base font-extrabold text-white">إعلانات مشابهة في قسم {ad.categoryName}:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {relatedAds.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => {
                      onSelectAd(rel);
                      setSelectedPhotoIndex(0);
                    }}
                    className="p-2 bg-[#161616] hover:bg-[#1e1e1e] border border-[#262626] hover:border-amber-500/40 rounded-xl cursor-pointer transition flex items-center gap-3"
                  >
                    <img src={rel.photos[0]} alt="" className="w-14 h-14 object-cover rounded-lg shrink-0 border border-[#333]" />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-white text-xs truncate">{rel.title}</div>
                      <div className="text-[11px] font-black text-amber-400 mt-0.5">
                        {new Intl.NumberFormat('ar-SY').format(rel.priceSYP)} ل.س
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
