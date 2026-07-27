import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Upload, 
  Loader2
} from 'lucide-react';
import { SYRIA_GOVERNORATES, CATEGORIES } from '../data/syriaData';
import { Ad, ConditionType } from '../types';

interface PostAdModalProps {
  onClose: () => void;
  onAdCreated: (newAd: Ad) => void;
}

export const PostAdModal: React.FC<PostAdModalProps> = ({
  onClose,
  onAdCreated
}) => {
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('solar');
  const [governorate, setGovernorate] = useState('دمشق');
  const [district, setDistrict] = useState('المزة');
  const [priceSYP, setPriceSYP] = useState<number | ''>('');
  const [priceUSD, setPriceUSD] = useState<number | ''>('');
  const [isNegotiable, setIsNegotiable] = useState(true);
  const [condition, setCondition] = useState<ConditionType>('جديد');
  const [description, setDescription] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('0933112233');
  const [sellerWhatsApp, setSellerWhatsApp] = useState('963933112233');
  
  // Photos state
  const [photos, setPhotos] = useState<string[]>([]);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  
  // AI generation loading state
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [aiError, setAiError] = useState('');

  const [selectedImageStyle, setSelectedImageStyle] = useState<'studio' | 'home' | 'banner'>('studio');

  const handleGenerateAiImage = async () => {
    if (!title.trim()) {
      setAiError('يرجى كتابة عنوان الإعلان أولاً ليتنسى للذكاء الاصطناعي توليد صورة مناسبة.');
      return;
    }
    setAiError('');
    setIsGeneratingImage(true);

    try {
      const res = await fetch('/api/generate-ad-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category: categoryId,
          governorate,
          priceSYP: Number(priceSYP) || undefined,
          style: selectedImageStyle
        })
      });
      const data = await res.json();
      if (data.imageUrl) {
        setPhotos((prev) => [data.imageUrl, ...prev]);
      }
    } catch (e) {
      console.error(e);
      setAiError('تعذر توليد الصورة بالذكاء الاصطناعي حالياً.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // Preset sample photo choices by category for user convenience
  const samplePhotoPresets: Record<string, string[]> = {
    solar: [
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80'
    ],
    vehicles: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80'
    ],
    realestate: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    electronics: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
    ],
    furniture: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'
    ],
    jobs: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'
    ]
  };

  const handleAddPhotoUrl = () => {
    if (!customPhotoUrl.trim()) return;
    setPhotos([...photos, customPhotoUrl.trim()]);
    setCustomPhotoUrl('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // AI Description Generator endpoint call
  const handleGenerateAIDescription = async () => {
    if (!title.trim()) {
      setAiError('يرجى أدخال عنوان الإعلان أولاً ليتسنى للذكاء الاصطناعي صياغة الوصف المناسب.');
      return;
    }
    setAiError('');
    setIsGeneratingAI(true);

    const selectedCategoryObj = CATEGORIES.find((c) => c.id === categoryId);

    try {
      const res = await fetch('/api/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category: selectedCategoryObj ? selectedCategoryObj.nameAr : categoryId,
          governorate,
          condition,
          price: priceSYP ? `${priceSYP} ليرة سورية` : 'قابل للتفاوض',
          details: description
        })
      });

      const data = await res.json();
      if (data.description) {
        setDescription(data.description);
      }
    } catch (err) {
      console.error(err);
      setAiError('تعذر الاتصال بـ الذكاء الاصطناعي، يمكنك كتابة الوصف يدوياً.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !sellerName.trim()) return;

    const selectedCategoryObj = CATEGORIES.find((c) => c.id === categoryId);
    
    // Fallback image if none added
    const finalPhotos = photos.length > 0 ? photos : (samplePhotoPresets[categoryId] || [
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'
    ]);

    const newAd: Ad = {
      id: `user-ad-${Date.now()}`,
      title,
      categoryId,
      categoryName: selectedCategoryObj ? selectedCategoryObj.nameAr : 'عام',
      governorate,
      cityDistrict: district || governorate,
      priceSYP: Number(priceSYP) || 0,
      priceUSD: priceUSD ? Number(priceUSD) : undefined,
      isNegotiable,
      condition,
      description: description || `إعلان عن ${title} في ${governorate} - ${district}. حالة ممتازة، التواصل عبر الواتساب أو الهاتف المرفق.`,
      photos: finalPhotos,
      sellerName,
      sellerPhone,
      sellerWhatsApp,
      createdAt: new Date().toISOString(),
      isFeatured: false,
      status: 'active',
      views: 1,
      likesCount: 0,
      isUserOwned: true
    };

    onAdCreated(newAd);
    onClose();
  };

  // Get current governorate's district options
  const selectedGovObj = SYRIA_GOVERNORATES.find((g) => g.nameAr === governorate);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 dir-rtl">
      <div className="bg-[#121212] text-slate-100 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden border border-[#2a2a2a] my-auto relative animate-fadeIn">
        
        {/* Modal Header */}
        <div className="bg-[#181818] border-b border-[#282828] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 font-black flex items-center justify-center">
              +
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white">إضافة إعلان جديد في سوريا</h2>
              <p className="text-[11px] text-slate-400">مجاني • ينشر فوراً لآلاف المشترين</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 max-h-[82vh] overflow-y-auto space-y-5">
          
          {/* Title Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">عنوان الإعلان الرئيسي *</label>
            <input
              type="text"
              required
              placeholder="مثال: منظومة طاقة شمسية 5.5KW مع بطارية ليتيوم في المزة"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#1c1c1c] border border-[#333] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-semibold"
            />
          </div>

          {/* Category & Condition Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">القسم الرئيسي *</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-[#1c1c1c] border border-[#333] rounded-xl px-3 py-2.5 text-xs text-white font-bold focus:outline-none focus:border-amber-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.nameAr}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">حالة السلعة *</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ConditionType)}
                className="w-full bg-[#1c1c1c] border border-[#333] rounded-xl px-3 py-2.5 text-xs text-white font-bold focus:outline-none focus:border-amber-500"
              >
                <option value="جديد">جديد بالكرتونة</option>
                <option value="مستعمل بحالة الممتاز">مستعمل بحالة الممتاز</option>
                <option value="مستعمل جيد">مستعمل جيد</option>
                <option value="بحاجة صيانة">بحاجة صيانة أو قطع غيار</option>
              </select>
            </div>
          </div>

          {/* Governorate & District Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">المحافظة *</label>
              <select
                value={governorate}
                onChange={(e) => {
                  setGovernorate(e.target.value);
                  const firstDist = SYRIA_GOVERNORATES.find(g => g.nameAr === e.target.value)?.districts[0];
                  if (firstDist) setDistrict(firstDist);
                }}
                className="w-full bg-[#1c1c1c] border border-[#333] rounded-xl px-3 py-2.5 text-xs text-white font-bold focus:outline-none focus:border-amber-500"
              >
                {SYRIA_GOVERNORATES.map((gov) => (
                  <option key={gov.id} value={gov.nameAr}>{gov.nameAr}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">المنطقة / الحي *</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-[#1c1c1c] border border-[#333] rounded-xl px-3 py-2.5 text-xs text-white font-semibold focus:outline-none focus:border-amber-500"
              >
                {selectedGovObj?.districts.map((d, i) => (
                  <option key={i} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="p-4 bg-[#181818] border border-[#282828] rounded-2xl space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">السعر بالليرة السورية (ل.س)</label>
                <input
                  type="number"
                  placeholder="مثال: 45000000"
                  value={priceSYP}
                  onChange={(e) => setPriceSYP(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-[#1e1e1e] border border-[#333] rounded-xl px-3 py-2 text-xs text-amber-400 font-bold focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">السعر التقريبي بالدولار ($ اختياري)</label>
                <input
                  type="number"
                  placeholder="مثال: 3000"
                  value={priceUSD}
                  onChange={(e) => setPriceUSD(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-[#1e1e1e] border border-[#333] rounded-xl px-3 py-2 text-xs text-emerald-400 font-bold focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isNegotiable}
                onChange={(e) => setIsNegotiable(e.target.checked)}
                className="rounded border-[#444] text-amber-500 focus:ring-amber-500 w-4 h-4 bg-[#222]"
              />
              <span className="text-xs font-bold text-slate-300">السعر قابل للتفاوض والمناهدة</span>
            </label>
          </div>

          {/* AI Description Generator & Description Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-300">التفاصيل والوصف *</label>
              
              <button
                type="button"
                onClick={handleGenerateAIDescription}
                disabled={isGeneratingAI}
                className="flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-extrabold text-[11px] px-3 py-1 rounded-lg transition disabled:opacity-50"
              >
                {isGeneratingAI ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>جاري كتابة الوصف بـ Gemini...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>صياغة وصف ذكي بالذكاء الاصطناعي</span>
                  </>
                )}
              </button>
            </div>

            {aiError && <p className="text-[11px] text-rose-400 mb-1">{aiError}</p>}

            <textarea
              rows={4}
              placeholder="اكتب مواصفات المنتج بالتفصيل، مدة الاستخدام، سبب البيع، والكفالة إن وجدت..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#1c1c1c] border border-[#333] rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 leading-relaxed"
            />
          </div>

          {/* Photos Upload & AI Generator */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 bg-[#181818] p-3 rounded-2xl border border-indigo-500/20">
              <div>
                <label className="text-xs font-bold text-slate-200 block">مولد الصور بالذكاء الاصطناعي (AI Photo Studio)</label>
                <span className="text-[10px] text-slate-400">ينشئ صورة احترافية موثقة لإعلانك مباشرة بناءً على العنوان</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-[#121212] p-1 rounded-xl border border-[#2a2a2a] text-[10px]">
                  <button
                    type="button"
                    onClick={() => setSelectedImageStyle('studio')}
                    className={`px-2 py-0.5 rounded-lg transition font-bold ${selectedImageStyle === 'studio' ? 'bg-amber-500 text-slate-950' : 'text-slate-400'}`}
                  >
                    استوديو
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedImageStyle('home')}
                    className={`px-2 py-0.5 rounded-lg transition font-bold ${selectedImageStyle === 'home' ? 'bg-amber-500 text-slate-950' : 'text-slate-400'}`}
                  >
                    منزلي
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedImageStyle('banner')}
                    className={`px-2 py-0.5 rounded-lg transition font-bold ${selectedImageStyle === 'banner' ? 'bg-amber-500 text-slate-950' : 'text-slate-400'}`}
                  >
                    بطاقة
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateAiImage}
                  disabled={isGeneratingImage}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-purple-900 to-indigo-900 hover:from-purple-800 hover:to-indigo-800 text-indigo-100 border border-indigo-400/40 font-black text-[11px] px-3.5 py-1.5 rounded-xl transition disabled:opacity-50 shadow-md shrink-0"
                >
                  {isGeneratingImage ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                      <span>جاري التوليد...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>توليد صورة بالـ AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              {/* File upload input */}
              <label className="border-2 border-dashed border-[#333] hover:border-amber-500/50 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer bg-[#181818] hover:bg-[#1f1f1f] transition">
                <Upload className="w-6 h-6 text-slate-400 mb-1" />
                <span className="text-xs font-bold text-slate-200">اختر صوراً من جهازك</span>
                <span className="text-[10px] text-slate-500">PNG, JPG, WEBP حتى 5 ميجا</span>
                <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>

              {/* URL paste input */}
              <div className="flex flex-col justify-center p-3 border border-[#2a2a2a] rounded-xl bg-[#181818] space-y-2">
                <span className="text-xs font-bold text-slate-300">أو أضف رابط صورة مباشر:</span>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://..."
                    value={customPhotoUrl}
                    onChange={(e) => setCustomPhotoUrl(e.target.value)}
                    className="flex-1 bg-[#222] border border-[#3a3a3a] text-xs rounded-lg px-2.5 py-1.5 focus:outline-none text-white placeholder-slate-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddPhotoUrl}
                    className="bg-amber-500 text-slate-950 text-xs font-black px-3 py-1.5 rounded-lg"
                  >
                    إضافة
                  </button>
                </div>
              </div>
            </div>

            {/* Added Photos preview list */}
            {photos.length > 0 && (
              <div className="mt-2 flex items-center gap-2 overflow-x-auto pb-1">
                {photos.map((p, idx) => (
                  <div key={idx} className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#333] shrink-0">
                    <img src={p} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos(photos.filter((_, i) => i !== idx))}
                      className="absolute top-1 right-1 bg-rose-600 text-white rounded-full p-0.5 shadow-md"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Seller Information */}
          <div className="p-4 bg-[#181818] border border-[#282828] rounded-2xl space-y-3">
            <h4 className="text-xs font-black text-amber-400">بيانات التواصل والتأكيد:</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">اسم البائع / الشركة *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: المهندس محمد العلي"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  className="w-full bg-[#202020] border border-[#333] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">رقم الهاتف للاتصال *</label>
                <input
                  type="text"
                  required
                  placeholder="0933112233"
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  className="w-full bg-[#202020] border border-[#333] rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">رقم الواتساب *</label>
                <input
                  type="text"
                  required
                  placeholder="963933112233"
                  value={sellerWhatsApp}
                  onChange={(e) => setSellerWhatsApp(e.target.value)}
                  className="w-full bg-[#202020] border border-[#333] rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-3 border-t border-[#262626] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#333] text-slate-400 font-bold text-xs hover:bg-[#222] transition"
            >
              إلغاء
            </button>

            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-7 py-2.5 rounded-xl shadow-lg shadow-amber-500/10 transition transform hover:-translate-y-0.5"
            >
              نشر الإعلان الآن مجاناً
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
