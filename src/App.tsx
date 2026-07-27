import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Sparkles, 
  ArrowUpDown, 
  RotateCcw, 
  ShieldAlert, 
  CheckCircle2
} from 'lucide-react';
import { INITIAL_ADS, SYRIA_SAFETY_TIPS } from './data/syriaData';
import { Ad, UserProfile } from './types';
import { Navbar } from './components/Navbar';
import { CategoryBar } from './components/CategoryBar';
import { HeroBanner } from './components/HeroBanner';
import { AdCard } from './components/AdCard';
import { AdDetailsModal } from './components/AdDetailsModal';
import { PostAdModal } from './components/PostAdModal';
import { ExchangeRateWidget } from './components/ExchangeRateWidget';
import { FavoritesView } from './components/FavoritesView';
import { MyAdsView } from './components/MyAdsView';
import { ChatModal } from './components/ChatModal';
import { AuthModal } from './components/AuthModal';
import { AiMarketAssistantModal } from './components/AiMarketAssistantModal';
import { SellerProfileModal } from './components/SellerProfileModal';
import { Footer } from './components/Footer';

export default function App() {
  // Main Ads list initialized with localStorage or INITIAL_ADS
  const [ads, setAds] = useState<Ad[]>(() => {
    try {
      const saved = localStorage.getItem('syria_classifieds_ads');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Error reading localStorage ads:', e);
    }
    return INITIAL_ADS;
  });

  // Favorites state
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('syria_classifieds_favorites');
      return saved ? JSON.parse(saved) : ['ad-101', 'ad-102'];
    } catch (e) {
      return ['ad-101', 'ad-102'];
    }
  });

  // Logged-in User profile state
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const savedUser = localStorage.getItem('syria_classifieds_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });

  // Persist state
  useEffect(() => {
    try {
      localStorage.setItem('syria_classifieds_ads', JSON.stringify(ads));
    } catch (e) {
      console.error(e);
    }
  }, [ads]);

  useEffect(() => {
    try {
      localStorage.setItem('syria_classifieds_favorites', JSON.stringify(favoriteIds));
    } catch (e) {
      console.error(e);
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('syria_classifieds_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('syria_classifieds_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentUser]);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGov, setSelectedGov] = useState('all');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'popular'>('newest');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');

  // Active Tab
  const [activeTab, setActiveTab] = useState<'home' | 'favorites' | 'my-ads'>('home');

  // Modals
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isCalcModalOpen, setIsCalcModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState(false);

  // Seller Profile Modal state
  const [sellerProfile, setSellerProfile] = useState<{
    sellerName: string;
    phone: string;
    whatsapp: string;
    governorate: string;
  } | null>(null);

  // Chat modal state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeChatAd, setActiveChatAd] = useState<Ad | null>(null);
  const [initialOfferMsg, setInitialOfferMsg] = useState<string | undefined>(undefined);

  const handleOpenChatWithAd = (ad: Ad, offerText?: string) => {
    setActiveChatAd(ad);
    setInitialOfferMsg(offerText);
    setIsChatOpen(true);
  };

  const handleOpenSellerProfile = (sellerName: string, phone: string, whatsapp: string, governorate: string) => {
    setSellerProfile({
      sellerName,
      phone,
      whatsapp,
      governorate
    });
  };

  // Toggle favorite
  const handleToggleFavorite = (adId: string) => {
    setFavoriteIds((prev) => 
      prev.includes(adId) ? prev.filter(id => id !== adId) : [...prev, adId]
    );
  };

  // Create new Ad
  const handleAdCreated = (newAd: Ad) => {
    setAds((prev) => [newAd, ...prev]);
    setActiveTab('my-ads');
  };

  // Toggle Ad status (Active vs Sold)
  const handleToggleStatus = (adId: string) => {
    setAds((prev) => prev.map(a => {
      if (a.id === adId) {
        return { ...a, status: a.status === 'active' ? 'sold' : 'active' };
      }
      return a;
    }));
  };

  // Delete Ad
  const handleDeleteAd = (adId: string) => {
    setAds((prev) => prev.filter(a => a.id !== adId));
  };

  // Reset all search filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedGov('all');
    setSelectedCat('all');
    setSelectedCondition('all');
    setSortBy('newest');
    setFeaturedOnly(false);
    setMinPrice('');
    setMaxPrice('');
  };

  // Filtered & Sorted Ads computation
  const filteredAds = useMemo(() => {
    return ads.filter((ad) => {
      // Keyword match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = ad.title.toLowerCase().includes(q);
        const matchesDesc = ad.description.toLowerCase().includes(q);
        const matchesGov = ad.governorate.toLowerCase().includes(q);
        const matchesDist = ad.cityDistrict.toLowerCase().includes(q);
        const matchesCat = ad.categoryName.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesGov && !matchesDist && !matchesCat) return false;
      }

      // Governorate match
      if (selectedGov !== 'all' && ad.governorate !== selectedGov) return false;

      // Category match
      if (selectedCat !== 'all' && ad.categoryId !== selectedCat) return false;

      // Condition match
      if (selectedCondition !== 'all' && ad.condition !== selectedCondition) return false;

      // Featured match
      if (featuredOnly && !ad.isFeatured) return false;

      // Price range
      if (minPrice !== '' && ad.priceSYP < minPrice) return false;
      if (maxPrice !== '' && ad.priceSYP > maxPrice) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.priceSYP - b.priceSYP;
      if (sortBy === 'price_desc') return b.priceSYP - a.priceSYP;
      if (sortBy === 'popular') return (b.views + b.likesCount) - (a.views + a.likesCount);
      // default 'newest'
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [ads, searchQuery, selectedGov, selectedCat, selectedCondition, sortBy, featuredOnly, minPrice, maxPrice]);

  // Favorite Ads list
  const favoriteAds = useMemo(() => {
    return ads.filter(a => favoriteIds.includes(a.id));
  }, [ads, favoriteIds]);

  // User Owned Ads list
  const userAds = useMemo(() => {
    return ads.filter(a => a.isUserOwned);
  }, [ads]);

  // Related ads for details modal
  const relatedAds = useMemo(() => {
    if (!selectedAd) return [];
    return ads.filter(a => a.id !== selectedAd.id && a.categoryId === selectedAd.categoryId).slice(0, 3);
  }, [ads, selectedAd]);

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950 font-sans dir-rtl">
      
      {/* Top Navigation Bar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedGov={selectedGov}
        setSelectedGov={setSelectedGov}
        selectedCat={selectedCat}
        setSelectedCat={setSelectedCat}
        favoritesCount={favoriteAds.length}
        userAdsCount={userAds.length}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenPostModal={() => setIsPostModalOpen(true)}
        onOpenCalcModal={() => setIsCalcModalOpen(true)}
        onOpenChatModal={() => setIsChatOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenAiAdvisorModal={() => setIsAiAdvisorOpen(true)}
        currentUser={currentUser}
      />

      {/* Main Content Render */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div>
            {/* Category Quick Bar */}
            <CategoryBar
              selectedCategory={selectedCat}
              onSelectCategory={(catId) => setSelectedCat(catId)}
            />

            {/* Hero Banner Section */}
            <HeroBanner
              onSearchKeyword={(kw) => {
                setSearchQuery(kw);
                window.scrollTo({ top: 400, behavior: 'smooth' });
              }}
              onOpenPostModal={() => setIsPostModalOpen(true)}
              onOpenCalcModal={() => setIsCalcModalOpen(true)}
              onOpenAiAdvisorModal={() => setIsAiAdvisorOpen(true)}
            />

            {/* Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
              
              {/* Filter Controls Bar */}
              <div className="bg-[#141414] border border-[#222222] rounded-2xl p-4 shadow-xl space-y-3">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-[#222222] pb-3">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-amber-400" />
                    <span className="font-extrabold text-white text-sm">تصفية نتائج البحث في سوريا</span>
                    <span className="bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      {filteredAds.length} إعلان
                    </span>
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
                    {/* Sort Selector */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-300 font-bold">
                      <ArrowUpDown className="w-3.5 h-3.5 text-amber-400" />
                      <span>ترتيب حسب:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="bg-[#1a1a1a] border border-[#333] text-white text-xs font-bold rounded-xl p-1.5 focus:outline-none focus:border-amber-500"
                      >
                        <option value="newest">الأحدث نشرأً</option>
                        <option value="price_asc">الأقل سعراً</option>
                        <option value="price_desc">الأعلى سعراً</option>
                        <option value="popular">الأكثر مشاهدة واهتماماً</option>
                      </select>
                    </div>

                    {/* Reset Button */}
                    <button
                      onClick={handleResetFilters}
                      className="text-xs font-bold text-slate-400 hover:text-amber-400 flex items-center gap-1 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>إعادة ضبط</span>
                    </button>
                  </div>
                </div>

                {/* Additional Filter Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {/* Condition selector */}
                  <select
                    value={selectedCondition}
                    onChange={(e) => setSelectedCondition(e.target.value)}
                    className="bg-[#1a1a1a] border border-[#333] text-slate-200 text-xs font-bold p-2 rounded-xl focus:outline-none focus:border-amber-500"
                  >
                    <option value="all">كل الحالات (جديد / مستعمل)</option>
                    <option value="جديد">جديد فقط</option>
                    <option value="مستعمل بحالة الممتاز">مستعمل بحالة الممتاز</option>
                    <option value="مستعمل جيد">مستعمل جيد</option>
                  </select>

                  {/* Featured Only Checkbox */}
                  <button
                    onClick={() => setFeaturedOnly(!featuredOnly)}
                    className={`p-2 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 ${
                      featuredOnly
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-[#1a1a1a] text-slate-300 border-[#333] hover:bg-[#252525]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>الإعلانات المميزة فقط</span>
                  </button>

                  {/* Price inputs */}
                  <input
                    type="number"
                    placeholder="السعر من (ل.س)..."
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                    className="bg-[#1a1a1a] border border-[#333] text-white text-xs font-semibold p-2 rounded-xl focus:outline-none focus:border-amber-500 placeholder-slate-500"
                  />

                  <input
                    type="number"
                    placeholder="السعر إلى (ل.س)..."
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                    className="bg-[#1a1a1a] border border-[#333] text-white text-xs font-semibold p-2 rounded-xl focus:outline-none focus:border-amber-500 placeholder-slate-500"
                  />
                </div>
              </div>

              {/* Ads Grid */}
              {filteredAds.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {filteredAds.map((ad) => (
                    <AdCard
                      key={ad.id}
                      ad={ad}
                      isFavorite={favoriteIds.includes(ad.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onSelectAd={(adItem) => {
                        setAds(prev => prev.map(a => a.id === adItem.id ? { ...a, views: a.views + 1 } : a));
                        setSelectedAd(adItem);
                      }}
                      onOpenChatWithAd={handleOpenChatWithAd}
                    />
                  ))}
                </div>
              ) : (
                /* Empty Search State */
                <div className="bg-[#141414] border border-[#222222] rounded-2xl p-12 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#1e1e1e] text-slate-500 mx-auto flex items-center justify-center border border-[#333]">
                    <Search className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-black text-white">لم نجد إعلانات مطابقة لفلتر البحث</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    جرب تغيير المحافظة أو اختيار قسم آخر، أو قم بمسح كلمات البحث للوصول لجميع المبوبات الحالية.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-6 py-2 rounded-xl transition inline-block mt-2 shadow-md"
                  >
                    إعادة إظهار كل الإعلانات
                  </button>
                </div>
              )}

              {/* Syrian Buying & Selling Safety Advice Banner */}
              <div className="bg-[#141414] text-white rounded-2xl p-6 border border-[#222222] space-y-3">
                <div className="flex items-center gap-2 border-b border-[#222222] pb-2">
                  <ShieldAlert className="w-5 h-5 text-amber-400" />
                  <h3 className="font-extrabold text-sm">إرشادات الأمان والمعاينة للمشترين والبائعين في سوريا</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-slate-300">
                  {SYRIA_SAFETY_TIPS.map((tip, index) => (
                    <div key={index} className="flex items-start gap-2 bg-[#1a1a1a] p-3 rounded-xl border border-[#2c2c2c]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Favorites View Tab */}
        {activeTab === 'favorites' && (
          <FavoritesView
            favoriteAds={favoriteAds}
            onToggleFavorite={handleToggleFavorite}
            onSelectAd={(ad) => setSelectedAd(ad)}
            onBackToHome={() => setActiveTab('home')}
            onOpenChatWithAd={handleOpenChatWithAd}
          />
        )}

        {/* My Ads Dashboard Tab */}
        {activeTab === 'my-ads' && (
          <MyAdsView
            userAds={userAds}
            onOpenPostModal={() => setIsPostModalOpen(true)}
            onToggleStatus={handleToggleStatus}
            onDeleteAd={handleDeleteAd}
            onSelectAd={(ad) => setSelectedAd(ad)}
            onBackToHome={() => setActiveTab('home')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectGov={(gov) => {
          setSelectedGov(gov);
          setActiveTab('home');
          window.scrollTo({ top: 350, behavior: 'smooth' });
        }}
        onSelectCat={(catId) => {
          setSelectedCat(catId);
          setActiveTab('home');
          window.scrollTo({ top: 350, behavior: 'smooth' });
        }}
      />

      {/* Modals */}
      {selectedAd && (
        <AdDetailsModal
          ad={selectedAd}
          onClose={() => setSelectedAd(null)}
          isFavorite={favoriteIds.includes(selectedAd.id)}
          onToggleFavorite={handleToggleFavorite}
          relatedAds={relatedAds}
          onSelectAd={(ad) => setSelectedAd(ad)}
          onOpenChatWithAd={handleOpenChatWithAd}
          onOpenSellerProfile={handleOpenSellerProfile}
        />
      )}

      {isPostModalOpen && (
        <PostAdModal
          onClose={() => setIsPostModalOpen(false)}
          onAdCreated={handleAdCreated}
        />
      )}

      {isCalcModalOpen && (
        <ExchangeRateWidget
          onClose={() => setIsCalcModalOpen(false)}
        />
      )}

      {isChatOpen && (
        <ChatModal
          isOpen={isChatOpen}
          onClose={() => {
            setIsChatOpen(false);
            setActiveChatAd(null);
            setInitialOfferMsg(undefined);
          }}
          activeAd={activeChatAd}
          currentUser={currentUser}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          initialOfferMessage={initialOfferMsg}
        />
      )}

      {isAuthModalOpen && (
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          currentUser={currentUser}
          onLoginSuccess={(user) => setCurrentUser(user)}
          onLogout={() => setCurrentUser(null)}
        />
      )}

      {isAiAdvisorOpen && (
        <AiMarketAssistantModal
          isOpen={isAiAdvisorOpen}
          onClose={() => setIsAiAdvisorOpen(false)}
        />
      )}

      {sellerProfile && (
        <SellerProfileModal
          isOpen={!!sellerProfile}
          onClose={() => setSellerProfile(null)}
          sellerName={sellerProfile.sellerName}
          sellerPhone={sellerProfile.phone}
          sellerWhatsApp={sellerProfile.whatsapp}
          governorate={sellerProfile.governorate}
          allAds={ads}
          onSelectAd={(ad) => setSelectedAd(ad)}
          onOpenChatWithAd={handleOpenChatWithAd}
        />
      )}

    </div>
  );
}
