import React from 'react';
import { 
  Building2, 
  Sun, 
  Car, 
  Home, 
  Smartphone, 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Search,
  CheckCircle2
} from 'lucide-react';
import { SYRIA_STATS } from '../data/syriaData';

interface HeroBannerProps {
  onSearchKeyword: (keyword: string) => void;
  onOpenPostModal: () => void;
  onOpenCalcModal: () => void;
  onOpenAiAdvisorModal?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onSearchKeyword,
  onOpenPostModal,
  onOpenCalcModal,
  onOpenAiAdvisorModal
}) => {
  return (
    <div className="relative overflow-hidden bg-[#090909] text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-[#1f1f1f]">
      
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Right Column: Heading & Value Proposition */}
          <div className="lg:col-span-7 space-y-4 text-right">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>المنصة الأولى الموثوقة للإعلانات والمبوبات في سوريا</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-snug">
              بع واشترِ في <span className="text-amber-400">سوريا</span> بسهولة وأمان
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-normal max-w-2xl leading-relaxed">
              تصفح آلاف الإعلانات الحقيقية للسيارات، العقارات، أجهزة الطاقة الشمسية والإنفرترات، الهواتف، والوظائف الشاغرة في جميع المحافظات السورية مع تواصل مباشر عبر المحادثة والواتساب.
            </p>

            {/* Popular Search Tag Pills */}
            <div className="pt-2">
              <span className="text-xs text-slate-400 font-bold block mb-2">الأكثر بحثاً في سوريا الآن:</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => onSearchKeyword('طاقة شمسية')}
                  className="flex items-center gap-1.5 bg-[#161616] hover:bg-[#222] text-amber-300 border border-amber-500/40 px-3 py-1 rounded-lg text-xs font-bold transition"
                >
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>طاقة شمسية وانفرترات</span>
                </button>

                <button
                  onClick={() => onSearchKeyword('BMW')}
                  className="flex items-center gap-1.5 bg-[#161616] hover:bg-[#222] text-blue-300 border border-[#2b2b2b] px-3 py-1 rounded-lg text-xs font-bold transition"
                >
                  <Car className="w-3.5 h-3.5 text-blue-400" />
                  <span>سيارات للبيع</span>
                </button>

                <button
                  onClick={() => onSearchKeyword('المزة')}
                  className="flex items-center gap-1.5 bg-[#161616] hover:bg-[#222] text-emerald-300 border border-[#2b2b2b] px-3 py-1 rounded-lg text-xs font-bold transition"
                >
                  <Home className="w-3.5 h-3.5 text-emerald-400" />
                  <span>شقق المزة اتستراد</span>
                </button>

                <button
                  onClick={() => onSearchKeyword('آيفون مجمرك')}
                  className="flex items-center gap-1.5 bg-[#161616] hover:bg-[#222] text-purple-300 border border-[#2b2b2b] px-3 py-1 rounded-lg text-xs font-bold transition"
                >
                  <Smartphone className="w-3.5 h-3.5 text-purple-400" />
                  <span>آيفون مجمرك رسمي</span>
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenPostModal}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg shadow-amber-500/20 transition transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>انشر إعلانك مجاناً الآن</span>
                <TrendingUp className="w-4 h-4" />
              </button>

              {onOpenAiAdvisorModal && (
                <button
                  onClick={onOpenAiAdvisorModal}
                  className="bg-gradient-to-r from-indigo-900/80 to-purple-900/80 hover:from-indigo-900 hover:to-purple-900 text-indigo-200 hover:text-white border border-indigo-500/40 font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition flex items-center gap-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span>مستشار السوق بـ Gemini</span>
                </button>
              )}

              <button
                onClick={onOpenCalcModal}
                className="bg-[#181818] hover:bg-[#222] text-slate-200 border border-[#333] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition flex items-center gap-2"
              >
                <span>حاسبة الطاقة والعملات</span>
              </button>
            </div>
          </div>

          {/* Left Column: Syrian Market Quick Stats Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#121212] border border-[#262626] rounded-2xl p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-[#222] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-extrabold text-emerald-400">سوق سوريا المباشر اليوم</span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">14 محافظة سورية</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#181818] p-3 rounded-xl border border-[#262626]">
                  <span className="text-slate-400 text-[11px] font-bold block mb-1">إجمالي الإعلانات</span>
                  <span className="text-xl font-black text-amber-400">{SYRIA_STATS.totalAdsCount.toLocaleString('ar-EG')}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">إعلان موثق نشط</span>
                </div>

                <div className="bg-[#181818] p-3 rounded-xl border border-[#262626]">
                  <span className="text-slate-400 text-[11px] font-bold block mb-1">المستخدمين الموثقين</span>
                  <span className="text-xl font-black text-emerald-400">{SYRIA_STATS.activeUsersCount.toLocaleString('ar-EG')}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">بائع ومشتري</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300 pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>تواصل مباشر عبر المحادثة الفورية، الواتساب أو الاتصال</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>تسعير شفاف بالليرة السورية والدولار الأمريكي</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>توليد وصياغة وصف الإعلان تلقائياً عبر المساعد الذكي</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
