import React from 'react';
import { Building2, ShieldCheck, Heart } from 'lucide-react';
import { SYRIA_GOVERNORATES, CATEGORIES } from '../data/syriaData';

interface FooterProps {
  onSelectGov: (gov: string) => void;
  onSelectCat: (cat: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectGov, onSelectCat }) => {
  return (
    <footer className="bg-[#0a0a0a] text-slate-400 pt-12 pb-8 border-t border-[#1a1a1a] mt-16 dir-rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white">إعلانات <span className="text-amber-400">سوريا</span></span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              المنصة الموحدة الأولى للإعلانات المبوبة السورية والمبيعات المباشرة. لبيع وشراء السيارات، العقارات، أجهزة الطاقة الشمسية، الهواتف والخدمات في 14 محافظة سورية.
            </p>

            <div className="pt-2 text-xs text-amber-400 font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>تواصل مباشر وبدون أي عمولات أو رسوم وسيط</span>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider">الأقسام الرئيسية</h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCat(cat.id)}
                    className="hover:text-amber-400 transition"
                  >
                    {cat.nameAr}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Governorates */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider">المحافظات السورية</h4>
            <ul className="space-y-2 text-xs">
              {SYRIA_GOVERNORATES.slice(0, 6).map((gov) => (
                <li key={gov.id}>
                  <button
                    onClick={() => onSelectGov(gov.nameAr)}
                    className="hover:text-amber-400 transition"
                  >
                    إعلانات {gov.nameAr}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety & Help */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider">الأمان والدعم</h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>نصائح البيع الآمن</li>
              <li>اتفاقية الشروط والاستخدام</li>
              <li>فحص بطاريات الطاقة الشمسية</li>
              <li>التواصل مع إدارة الموقع</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#1a1a1a] text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            جميع الحقوق محفوظة © {new Date().getFullYear()} • موقع إعلانات سوريا (Syria Classifieds)
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>صُنِعَ لخدمة كافة المحافظات والمناطق السورية</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>

      </div>
    </footer>
  );
};
