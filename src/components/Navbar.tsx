import React, { useState } from 'react';
import { 
  PlusCircle, 
  Search, 
  Heart, 
  User, 
  MapPin, 
  Layers, 
  Calculator, 
  X,
  Menu,
  ShieldCheck,
  Building2,
  MessageSquare,
  Sparkles,
  LogOut,
  CheckCircle2
} from 'lucide-react';
import { SYRIA_GOVERNORATES, CATEGORIES } from '../data/syriaData';
import { UserProfile } from '../types';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedGov: string;
  setSelectedGov: (gov: string) => void;
  selectedCat: string;
  setSelectedCat: (cat: string) => void;
  favoritesCount: number;
  userAdsCount: number;
  activeTab: 'home' | 'favorites' | 'my-ads';
  setActiveTab: (tab: 'home' | 'favorites' | 'my-ads') => void;
  onOpenPostModal: () => void;
  onOpenCalcModal: () => void;
  onOpenChatModal: () => void;
  onOpenAuthModal: () => void;
  onOpenAiAdvisorModal: () => void;
  currentUser: UserProfile | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  setSearchQuery,
  selectedGov,
  setSelectedGov,
  selectedCat,
  setSelectedCat,
  favoritesCount,
  userAdsCount,
  activeTab,
  setActiveTab,
  onOpenPostModal,
  onOpenCalcModal,
  onOpenChatModal,
  onOpenAuthModal,
  onOpenAiAdvisorModal,
  currentUser
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerData, setTickerData] = useState<{ usdSell?: number; gold21?: number } | null>(null);

  React.useEffect(() => {
    fetch('/api/exchange-rates')
      .then((res) => res.json())
      .then((data) => {
        if (data?.markets?.damascus?.usd?.sell) {
          setTickerData({
            usdSell: data.markets.damascus.usd.sell,
            gold21: data?.goldSYP?.karat21?.sell
          });
        }
      })
      .catch((e) => console.error(e));
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0c0c0c] border-b border-[#222222] shadow-xl">
      {/* Top Banner Notice */}
      <div className="bg-[#111111] text-slate-300 text-xs py-1.5 px-4 border-b border-[#1e1e1e]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> سوق سوريا الموثق
            </span>
            <span className="text-slate-400 text-[11px] hidden md:inline">الإعلانات المبوبة في جميع المحافظات (دمشق، حلب، حمص، الساحل)</span>

            {/* Live Ticker Badge */}
            {tickerData && (
              <button
                onClick={onOpenCalcModal}
                className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded text-[11px] font-black flex items-center gap-1.5 transition"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>الدولار: {tickerData.usdSell?.toLocaleString()} ل.س</span>
                {tickerData.gold21 && (
                  <span className="hidden sm:inline border-r border-emerald-500/30 pr-1.5 mr-1 text-amber-300">
                    الذهب 21: {tickerData.gold21.toLocaleString('ar-SY')} ل.س
                  </span>
                )}
              </button>
            )}
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-[11px]">
            <button
              onClick={onOpenAiAdvisorModal}
              className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-white border border-indigo-500/30 px-2.5 py-0.5 rounded-lg transition font-bold flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>مستشار السوق بـ Gemini</span>
            </button>

            <span className="text-slate-700">|</span>

            <button 
              onClick={onOpenCalcModal}
              className="hover:text-amber-400 transition flex items-center gap-1 text-amber-300/90 font-medium"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              أسعار الصرف والحاسبة
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => { setActiveTab('home'); setSelectedCat('all'); setSelectedGov('all'); setSearchQuery(''); }}
              className="flex items-center gap-2.5 text-right group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform font-black">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-black text-xl text-white tracking-tight flex items-center gap-1.5">
                  إعلانات <span className="text-amber-400">سوريا</span>
                </div>
                <div className="text-[10px] font-bold text-slate-400 -mt-1">
                  سوق المبوبات والمبيعات الشامل
                </div>
              </div>
            </button>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-2xl items-center gap-2 bg-[#161616] p-1.5 rounded-xl border border-[#2b2b2b] focus-within:border-amber-500/50 transition">
            {/* Governorate Selector */}
            <div className="relative min-w-[130px] border-l border-[#2e2e2e] pl-1">
              <div className="flex items-center gap-1.5 px-2 text-slate-400 text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <select
                  value={selectedGov}
                  onChange={(e) => setSelectedGov(e.target.value)}
                  className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer w-full"
                >
                  <option value="all" className="bg-[#1a1a1a]">كل المحافظات</option>
                  {SYRIA_GOVERNORATES.map((gov) => (
                    <option key={gov.id} value={gov.nameAr} className="bg-[#1a1a1a]">{gov.nameAr}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category Selector */}
            <div className="relative min-w-[130px] border-l border-[#2e2e2e] pl-1">
              <div className="flex items-center gap-1.5 px-2 text-slate-400 text-xs font-semibold">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <select
                  value={selectedCat}
                  onChange={(e) => setSelectedCat(e.target.value)}
                  className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer w-full"
                >
                  <option value="all" className="bg-[#1a1a1a]">جميع الأقسام</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id} className="bg-[#1a1a1a]">{cat.nameAr}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Keyword Input */}
            <div className="flex-1 flex items-center gap-2 px-2">
              <Search className="w-4 h-4 text-slate-500 shrink-0" />
              <input
                type="text"
                placeholder="ابحث عن سيارة، شقة، طاقة شمسية، آيفون..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-slate-500 hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* User Actions & CTA */}
          <div className="hidden sm:flex items-center gap-2.5">
            
            {/* Chat Modal Toggle Button */}
            <button
              onClick={onOpenChatModal}
              className="relative p-2.5 rounded-xl bg-[#181818] hover:bg-[#222222] border border-[#2a2a2a] text-slate-300 hover:text-amber-400 transition flex items-center gap-1.5 text-xs font-bold"
              title="المحادثات المباشرة"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>الرسائل</span>
              <span className="bg-amber-500 text-slate-950 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">
                1
              </span>
            </button>

            {/* Favorites Button */}
            <button
              onClick={() => setActiveTab('favorites')}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition border ${
                activeTab === 'favorites' 
                  ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' 
                  : 'bg-[#181818] text-slate-300 border-[#2a2a2a] hover:bg-[#222]'
              }`}
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>المفضلة</span>
              {favoritesCount > 0 && (
                <span className="bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-extrabold">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* My Ads Button */}
            <button
              onClick={() => setActiveTab('my-ads')}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition border ${
                activeTab === 'my-ads' 
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                  : 'bg-[#181818] text-slate-300 border-[#2a2a2a] hover:bg-[#222]'
              }`}
            >
              <User className="w-4 h-4 text-amber-400" />
              <span>إعلاناتي</span>
              {userAdsCount > 0 && (
                <span className="bg-amber-500 text-slate-950 text-[10px] px-1.5 py-0.2 rounded-full font-black">
                  {userAdsCount}
                </span>
              )}
            </button>

            {/* User Auth Profile Trigger */}
            <button
              onClick={onOpenAuthModal}
              className="flex items-center gap-1.5 px-3 py-2 bg-[#181818] hover:bg-[#242424] border border-[#333] text-xs font-bold text-slate-200 rounded-xl transition"
            >
              {currentUser ? (
                <>
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-black border border-emerald-500/40">
                    ✓
                  </div>
                  <span className="max-w-[80px] truncate text-emerald-300">{currentUser.name.split(' ')[0]}</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4 text-amber-400" />
                  <span>تسجيل الدخول</span>
                </>
              )}
            </button>

            {/* Post Ad Button */}
            <button
              onClick={onOpenPostModal}
              className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition transform hover:-translate-y-0.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>أضف إعلان مجاناً</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 text-slate-300 hover:bg-[#222] rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 lg:hidden flex flex-col gap-2">
          <div className="flex items-center gap-2 bg-[#161616] p-2 rounded-xl border border-[#2b2b2b]">
            <Search className="w-4 h-4 text-slate-500 shrink-0" />
            <input
              type="text"
              placeholder="ابحث في إعلانات سوريا..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xs text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select
              value={selectedGov}
              onChange={(e) => setSelectedGov(e.target.value)}
              className="bg-[#161616] border border-[#2b2b2b] text-white text-xs font-bold p-2 rounded-xl focus:outline-none"
            >
              <option value="all" className="bg-[#1a1a1a]">📍 كل المحافظات</option>
              {SYRIA_GOVERNORATES.map((gov) => (
                <option key={gov.id} value={gov.nameAr} className="bg-[#1a1a1a]">{gov.nameAr}</option>
              ))}
            </select>

            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="bg-[#161616] border border-[#2b2b2b] text-white text-xs font-bold p-2 rounded-xl focus:outline-none"
            >
              <option value="all" className="bg-[#1a1a1a]">📁 جميع الأقسام</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id} className="bg-[#1a1a1a]">{cat.nameAr}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden mt-3 pt-3 border-t border-[#222] flex flex-col gap-2">
            <button
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
              className="w-full text-right py-2 px-3 rounded-lg text-xs font-bold text-slate-200 hover:bg-[#222]"
            >
              الرئيسية
            </button>
            <button
              onClick={() => { onOpenChatModal(); setMobileMenuOpen(false); }}
              className="w-full text-right py-2 px-3 rounded-lg text-xs font-bold text-amber-300 hover:bg-[#222] flex items-center justify-between"
            >
              <span>الرسائل والمحادثات</span>
              <span className="bg-amber-500 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">1</span>
            </button>
            <button
              onClick={() => { setActiveTab('favorites'); setMobileMenuOpen(false); }}
              className="w-full text-right py-2 px-3 rounded-lg text-xs font-bold text-slate-200 hover:bg-[#222] flex items-center justify-between"
            >
              <span>المفضلة</span>
              <span className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{favoritesCount}</span>
            </button>
            <button
              onClick={() => { setActiveTab('my-ads'); setMobileMenuOpen(false); }}
              className="w-full text-right py-2 px-3 rounded-lg text-xs font-bold text-slate-200 hover:bg-[#222] flex items-center justify-between"
            >
              <span>إعلاناتي</span>
              <span className="bg-amber-500 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">{userAdsCount}</span>
            </button>
            <button
              onClick={() => { onOpenAuthModal(); setMobileMenuOpen(false); }}
              className="w-full text-right py-2 px-3 rounded-lg text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30"
            >
              {currentUser ? `حسابي (${currentUser.name})` : 'تسجيل الدخول / توثيق حساب'}
            </button>
            <button
              onClick={() => { onOpenPostModal(); setMobileMenuOpen(false); }}
              className="w-full text-center py-2.5 bg-amber-500 text-slate-950 font-black rounded-xl text-xs mt-1"
            >
              + أضف إعلان جديد مجاناً
            </button>
          </div>
        )}

      </div>
    </header>
  );
};
