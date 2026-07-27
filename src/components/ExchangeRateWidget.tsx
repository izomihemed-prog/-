import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calculator, 
  Sun, 
  DollarSign, 
  Check, 
  Zap, 
  Tv, 
  Wind, 
  Lightbulb,
  Coins,
  TrendingUp,
  Car,
  MapPin,
  RefreshCw,
  Sparkles,
  ArrowRightLeft
} from 'lucide-react';
import { ESTIMATED_SYP_USD_RATE } from '../data/syriaData';

interface ExchangeRateWidgetProps {
  onClose: () => void;
}

interface MarketData {
  name: string;
  usd: { buy: number; sell: number; change: string };
  eur: { buy: number; sell: number; change: string };
  try: { buy: number; sell: number; change: string };
}

interface ExchangeApiResponse {
  lastUpdated: string;
  date: string;
  markets: {
    damascus: MarketData;
    aleppo: MarketData;
    idlib: MarketData;
  };
  goldSYP: {
    karat21: { buy: number; sell: number; unit: string };
    karat18: { buy: number; sell: number; unit: string };
    ounceUSD: number;
  };
  historicalUSD: { day: string; rate: number }[];
}

export const ExchangeRateWidget: React.FC<ExchangeRateWidgetProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'rates' | 'solar' | 'car'>('rates');
  
  // Live API Rates Data
  const [liveData, setLiveData] = useState<ExchangeApiResponse | null>(null);
  const [isLoadingRates, setIsLoadingRates] = useState(false);
  const [selectedMarketKey, setSelectedMarketKey] = useState<'damascus' | 'aleppo' | 'idlib'>('damascus');

  // Currency Converter State
  const [exchangeRate, setExchangeRate] = useState<number>(ESTIMATED_SYP_USD_RATE);
  const [sypAmount, setSypAmount] = useState<string>('150000000');
  const [usdAmount, setUsdAmount] = useState<string>('10000');
  const [convertTarget, setConvertTarget] = useState<'usd' | 'eur' | 'gold21'>('usd');

  // Car Custom Duty Calculator State
  const [carType, setCarType] = useState<'korean' | 'japanese' | 'german' | 'chinese'>('korean');
  const [carYear, setCarYear] = useState<number>(2010);
  const [engineCC, setEngineCC] = useState<number>(1600);
  const [carEstValueUSD, setCarEstValueUSD] = useState<number>(8500);

  // Solar calculator state
  const [selectedAppliances, setSelectedAppliances] = useState<{
    ac15: boolean;
    fridge: boolean;
    tv: boolean;
    fans: boolean;
    lights: boolean;
    washingMachine: boolean;
  }>({
    ac15: true,
    fridge: true,
    tv: true,
    fans: true,
    lights: true,
    washingMachine: false
  });

  const fetchLiveRates = async () => {
    setIsLoadingRates(true);
    try {
      const res = await fetch('/api/exchange-rates');
      const data: ExchangeApiResponse = await res.json();
      setLiveData(data);
      if (data.markets?.damascus?.usd?.sell) {
        setExchangeRate(data.markets.damascus.usd.sell);
        setUsdAmount((parseFloat(sypAmount) / data.markets.damascus.usd.sell).toFixed(2));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingRates(false);
    }
  };

  useEffect(() => {
    fetchLiveRates();
  }, []);

  const handleSYPChange = (val: string) => {
    setSypAmount(val);
    const num = parseFloat(val);
    if (!isNaN(num) && exchangeRate > 0) {
      setUsdAmount((num / exchangeRate).toFixed(2));
    } else {
      setUsdAmount('');
    }
  };

  const handleUSDChange = (val: string) => {
    setUsdAmount(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setSypAmount(Math.round(num * exchangeRate).toString());
    } else {
      setSypAmount('');
    }
  };

  // Car Custom Duty Calculation Logic for Syria
  const calculateCarRegistration = () => {
    let dutyPercent = 0.35; // base percentage
    if (engineCC > 2000) dutyPercent = 0.50;
    else if (engineCC > 1600) dutyPercent = 0.40;
    else dutyPercent = 0.30;

    const ageDiscount = Math.min((2026 - carYear) * 0.02, 0.30); // max 30% age adjustment
    const finalDutyRate = Math.max(0.15, dutyPercent - ageDiscount);

    const customDutyUSD = Math.round(carEstValueUSD * finalDutyRate);
    const transferFeesUSD = 250; // standard plate and technical inspection
    const totalEstUSD = customDutyUSD + transferFeesUSD;

    return {
      customDutyUSD,
      transferFeesUSD,
      totalEstUSD,
      totalEstSYP: totalEstUSD * exchangeRate
    };
  };

  // Solar calculation logic
  const calculateSolarRequirements = () => {
    let totalWatts = 0;
    if (selectedAppliances.ac15) totalWatts += 1800; // 1.5 ton AC
    if (selectedAppliances.fridge) totalWatts += 250;
    if (selectedAppliances.tv) totalWatts += 100;
    if (selectedAppliances.fans) totalWatts += 150;
    if (selectedAppliances.lights) totalWatts += 100;
    if (selectedAppliances.washingMachine) totalWatts += 500;

    let inverterKva = 3.5;
    let batteryAh = 100; // Lithium 48V
    let panelsWatts = 2200;
    let estCostUSD = 1800;

    if (totalWatts > 2200) {
      inverterKva = 5.5;
      batteryAh = 200;
      panelsWatts = 3300;
      estCostUSD = 2800;
    } else if (totalWatts > 1200) {
      inverterKva = 3.5;
      batteryAh = 150;
      panelsWatts = 2200;
      estCostUSD = 2100;
    } else {
      inverterKva = 2.2;
      batteryAh = 100;
      panelsWatts = 1100;
      estCostUSD = 1200;
    }

    return {
      totalWatts,
      inverterKva,
      batteryAh,
      panelsWatts,
      estCostUSD,
      estCostSYP: estCostUSD * exchangeRate
    };
  };

  const solarResult = calculateSolarRequirements();
  const carResult = calculateCarRegistration();

  const currentMarket = liveData?.markets?.[selectedMarketKey];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 dir-rtl">
      <div className="bg-[#121212] text-slate-100 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-[#2a2a2a] my-auto relative animate-fadeIn">
        
        {/* Header Bar */}
        <div className="bg-[#181818] border-b border-[#282828] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500 text-slate-950 font-extrabold shadow-lg">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-white">مركز أسعار الصرف والأدوات الذكية</h2>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  مباشر سوريا
                </span>
              </div>
              <p className="text-[11px] text-amber-400">أسعار الصرف الحية، محول الذهب، وحاسبات الطاقة والسيارات</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="bg-[#141414] border-b border-[#262626] px-6 pt-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('rates')}
            className={`py-2.5 px-4 rounded-t-xl font-black text-xs transition flex items-center gap-2 border-b-2 ${
              activeTab === 'rates'
                ? 'border-amber-500 text-amber-400 bg-[#1e1e1e]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Coins className="w-4 h-4 text-amber-400" />
            <span>أسعار الصرف والذهب</span>
          </button>

          <button
            onClick={() => setActiveTab('solar')}
            className={`py-2.5 px-4 rounded-t-xl font-black text-xs transition flex items-center gap-2 border-b-2 ${
              activeTab === 'solar'
                ? 'border-amber-500 text-amber-400 bg-[#1e1e1e]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sun className="w-4 h-4 text-amber-400" />
            <span>حاسبة الأحمال الشمسية</span>
          </button>

          <button
            onClick={() => setActiveTab('car')}
            className={`py-2.5 px-4 rounded-t-xl font-black text-xs transition flex items-center gap-2 border-b-2 ${
              activeTab === 'car'
                ? 'border-amber-500 text-amber-400 bg-[#1e1e1e]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Car className="w-4 h-4 text-amber-400" />
            <span>حاسبة جمركة السيارات</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-4 sm:p-6 max-h-[75vh] overflow-y-auto space-y-6">
          
          {/* TAB 1: LIVE EXCHANGE RATES & GOLD */}
          {activeTab === 'rates' && (
            <div className="space-y-6">
              
              {/* Market Selection Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#181818] p-4 rounded-2xl border border-[#282828]">
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-black text-white">اختر السوق المحلي لمشاهدة أسعار الصرف الحية:</span>
                  </div>
                  {liveData && (
                    <div className="text-[10px] text-slate-400 mt-1">
                      تاريخ التحديث: {liveData.date} • {liveData.lastUpdated}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {[
                    { key: 'damascus', label: 'دمشق' },
                    { key: 'aleppo', label: 'حلب' },
                    { key: 'idlib', label: 'إدلب والشمال' }
                  ].map((m) => (
                    <button
                      key={m.key}
                      onClick={() => setSelectedMarketKey(m.key as any)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                        selectedMarketKey === m.key
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : 'bg-[#222] text-slate-300 border-[#333] hover:bg-[#2a2a2a]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}

                  <button
                    onClick={fetchLiveRates}
                    disabled={isLoadingRates}
                    className="p-1.5 bg-[#222] hover:bg-[#333] border border-[#333] text-amber-400 rounded-xl transition"
                    title="تحديث البيانات الآن"
                  >
                    <RefreshCw className={`w-4 h-4 ${isLoadingRates ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Currency Rate Cards */}
              {currentMarket && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-[#181818] p-4 rounded-2xl border border-emerald-500/30 space-y-2">
                    <div className="flex items-center justify-between text-xs font-extrabold text-emerald-400">
                      <span>الدولار الأمريكي ($)</span>
                      <span className="text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded-full">{currentMarket.usd.change}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-slate-400">شراء: <strong className="text-white font-black">{currentMarket.usd.buy.toLocaleString()}</strong></span>
                      <span className="text-slate-400">مبيع: <strong className="text-emerald-400 font-black">{currentMarket.usd.sell.toLocaleString()}</strong></span>
                    </div>
                  </div>

                  <div className="bg-[#181818] p-4 rounded-2xl border border-indigo-500/30 space-y-2">
                    <div className="flex items-center justify-between text-xs font-extrabold text-indigo-400">
                      <span>اليورو الأوروبي (€)</span>
                      <span className="text-[10px] bg-indigo-500/20 px-2 py-0.5 rounded-full">{currentMarket.eur.change}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-slate-400">شراء: <strong className="text-white font-black">{currentMarket.eur.buy.toLocaleString()}</strong></span>
                      <span className="text-slate-400">مبيع: <strong className="text-indigo-400 font-black">{currentMarket.eur.sell.toLocaleString()}</strong></span>
                    </div>
                  </div>

                  <div className="bg-[#181818] p-4 rounded-2xl border border-amber-500/30 space-y-2">
                    <div className="flex items-center justify-between text-xs font-extrabold text-amber-400">
                      <span>الليرة التركية (₺)</span>
                      <span className="text-[10px] bg-amber-500/20 px-2 py-0.5 rounded-full">{currentMarket.try.change}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-slate-400">شراء: <strong className="text-white font-black">{currentMarket.try.buy}</strong></span>
                      <span className="text-slate-400">مبيع: <strong className="text-amber-400 font-black">{currentMarket.try.sell}</strong></span>
                    </div>
                  </div>
                </div>
              )}

              {/* Gold Rates Banner */}
              {liveData?.goldSYP && (
                <div className="bg-gradient-to-r from-amber-950/60 via-amber-900/40 to-slate-900 border border-amber-500/40 p-4 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
                    <div className="flex items-center gap-2">
                      <Coins className="w-5 h-5 text-amber-400" />
                      <h3 className="text-xs font-black text-amber-300">أسعار الذهب الرسمية في جمعية الصاغة بدمشق</h3>
                    </div>
                    <span className="text-[11px] font-bold text-amber-400">أونصة الذهب عالمياً: ${liveData.goldSYP.ounceUSD}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-[#141414] p-3 rounded-xl border border-amber-500/30 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-amber-300">غرام الذهب عيار 21</span>
                        <div className="text-[10px] text-slate-400">مبيع الصاغة بالليرة</div>
                      </div>
                      <span className="text-base font-black text-amber-400">
                        {liveData.goldSYP.karat21.sell.toLocaleString('ar-SY')} ل.س
                      </span>
                    </div>

                    <div className="bg-[#141414] p-3 rounded-xl border border-amber-500/30 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-amber-300">غرام الذهب عيار 18</span>
                        <div className="text-[10px] text-slate-400">مبيع الصاغة بالليرة</div>
                      </div>
                      <span className="text-base font-black text-amber-400">
                        {liveData.goldSYP.karat18.sell.toLocaleString('ar-SY')} ل.س
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Currency & Gold Converter Widget */}
              <div className="p-4 bg-[#181818] border border-[#282828] rounded-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-[#282828] pb-2">
                  <div className="flex items-center gap-2">
                    <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-xs font-black text-white">محول المبالغ المباشر (ليرة سورية ⇆ دولار ⇆ ذهب)</h3>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-400 font-semibold">سعر الصرف المستخدم:</span>
                    <input
                      type="number"
                      value={exchangeRate}
                      onChange={(e) => {
                        const newRate = parseFloat(e.target.value) || 1;
                        setExchangeRate(newRate);
                        if (sypAmount) setUsdAmount((parseFloat(sypAmount) / newRate).toFixed(2));
                      }}
                      className="w-24 bg-[#222] border border-[#3a3a3a] rounded-lg px-2 py-1 text-xs font-bold text-amber-400 text-center focus:outline-none"
                    />
                    <span className="text-slate-400 text-[11px]">ل.س/$</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">المبلغ بالليرة السورية (ل.س)</label>
                    <input
                      type="number"
                      value={sypAmount}
                      onChange={(e) => handleSYPChange(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-[#333] rounded-xl px-3 py-2.5 text-xs font-black text-amber-400 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">المبلغ بالدولار الأمريكي ($)</label>
                    <input
                      type="number"
                      value={usdAmount}
                      onChange={(e) => handleUSDChange(e.target.value)}
                      className="w-full bg-[#1e1e1e] border border-[#333] rounded-xl px-3 py-2.5 text-xs font-black text-emerald-400 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {liveData?.goldSYP?.karat21?.sell && (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 flex items-center justify-between">
                    <span>يشتري هذا المبلغ بالليرة ما يعادل تقريباً:</span>
                    <strong className="font-black text-amber-400 text-sm">
                      {(parseFloat(sypAmount || '0') / liveData.goldSYP.karat21.sell).toFixed(1)} غرام ذهب عيار 21
                    </strong>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: SOLAR POWER CALCULATOR */}
          {activeTab === 'solar' && (
            <div className="p-4 bg-[#181818] border border-amber-500/20 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 border-b border-[#282828] pb-2">
                <Sun className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <h3 className="text-xs font-black text-amber-300">حاسبة استطاعة المنظومة الشمسية المناسبة لبيتك</h3>
                  <p className="text-[10px] text-slate-400">حدد الأجهزة المراد تشغيلها لتقدير حجم الإنفرتر والبطارية واللوحات</p>
                </div>
              </div>

              {/* Appliance Selector Toggles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'ac15', label: 'مكيف 1.5 طن انفرتر', icon: <Wind className="w-4 h-4 text-blue-400" /> },
                  { id: 'fridge', label: 'ثلاجة / براد منزل', icon: <Zap className="w-4 h-4 text-emerald-400" /> },
                  { id: 'tv', label: 'شاشة تلفزيون ورسيفر', icon: <Tv className="w-4 h-4 text-purple-400" /> },
                  { id: 'fans', label: 'مراوح شحن أو سقفي', icon: <Wind className="w-4 h-4 text-amber-400" /> },
                  { id: 'lights', label: 'إنارة البيت كاملة', icon: <Lightbulb className="w-4 h-4 text-amber-300" /> },
                  { id: 'washingMachine', label: 'غسالة ملابس اتوماتيك', icon: <Zap className="w-4 h-4 text-teal-400" /> }
                ].map((item) => {
                  const isSelected = selectedAppliances[item.id as keyof typeof selectedAppliances];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedAppliances({
                        ...selectedAppliances,
                        [item.id]: !isSelected
                      })}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-sm'
                          : 'bg-[#1f1f1f] border-[#2c2c2c] text-slate-400 hover:bg-[#252525]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {item.icon}
                        <span className="text-[11px] truncate">{item.label}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Solar Estimation Calculation Output */}
              <div className="p-4 bg-[#141414] text-white rounded-xl space-y-3 border border-[#262626]">
                <div className="flex items-center justify-between border-b border-[#282828] pb-2">
                  <span className="text-xs font-bold text-slate-300">تقدير المواصفات والتكلفة التقريبية:</span>
                  <span className="text-[11px] font-mono text-amber-400 font-bold">الحمل الكلي: {solarResult.totalWatts} واط</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-[#1c1c1c] p-2.5 rounded-lg border border-[#2a2a2a]">
                    <span className="text-[10px] text-slate-400 block font-bold">حجم الإنفرتر المطلوب</span>
                    <span className="text-sm font-black text-amber-400">{solarResult.inverterKva} KVA</span>
                  </div>

                  <div className="bg-[#1c1c1c] p-2.5 rounded-lg border border-[#2a2a2a]">
                    <span className="text-[10px] text-slate-400 block font-bold">سعة البطارية (ليتيوم)</span>
                    <span className="text-sm font-black text-emerald-400">{solarResult.batteryAh} Ah / 48V</span>
                  </div>

                  <div className="bg-[#1c1c1c] p-2.5 rounded-lg border border-[#2a2a2a]">
                    <span className="text-[10px] text-slate-400 block font-bold">إجمالي قدرة الألواح</span>
                    <span className="text-sm font-black text-blue-400">{solarResult.panelsWatts} W</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#282828] flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">التكلفة التقريبية للمنظومة:</span>
                  <div className="text-left">
                    <div className="text-lg font-black text-amber-400">${solarResult.estCostUSD.toLocaleString('en-US')}</div>
                    <div className="text-[10px] text-slate-400 font-bold">
                      تساوي تقريباً {new Intl.NumberFormat('ar-SY').format(solarResult.estCostSYP)} ل.س
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CAR CUSTOM DUTY & REGISTRATION CALCULATOR */}
          {activeTab === 'car' && (
            <div className="p-4 bg-[#181818] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 border-b border-[#282828] pb-2">
                <Car className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <h3 className="text-xs font-black text-white">حاسبة جمرك وتفرغ وترسيم السيارات في سوريا</h3>
                  <p className="text-[10px] text-slate-400">احسب كلفة الجمرك ورسوم نقل الملكية والفحص الدوري</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">سنة صنع السيارة</label>
                  <select
                    value={carYear}
                    onChange={(e) => setCarYear(Number(e.target.value))}
                    className="w-full bg-[#1e1e1e] border border-[#333] rounded-xl px-3 py-2 text-slate-100 font-bold focus:outline-none"
                  >
                    {Array.from({ length: 25 }, (_, i) => 2026 - i).map((yr) => (
                      <option key={yr} value={yr}>{yr}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">سعة المحرك (سيسي CC)</label>
                  <select
                    value={engineCC}
                    onChange={(e) => setEngineCC(Number(e.target.value))}
                    className="w-full bg-[#1e1e1e] border border-[#333] rounded-xl px-3 py-2 text-slate-100 font-bold focus:outline-none"
                  >
                    <option value={1200}>أقل من 1300 CC</option>
                    <option value={1600}>1300 CC - 1600 CC</option>
                    <option value={2000}>1600 CC - 2000 CC</option>
                    <option value={2500}>أكثر من 2000 CC</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">القيمة التقديرية للسيارة ($)</label>
                  <input
                    type="number"
                    value={carEstValueUSD}
                    onChange={(e) => setCarEstValueUSD(Number(e.target.value))}
                    className="w-full bg-[#1e1e1e] border border-[#333] rounded-xl px-3 py-2.5 text-amber-400 font-black focus:outline-none"
                  />
                </div>
              </div>

              {/* Result Box */}
              <div className="p-4 bg-[#141414] rounded-xl border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span>رسوم الجمرك التقديرية:</span>
                  <strong className="text-amber-400 font-black">${carResult.customDutyUSD.toLocaleString()}</strong>
                </div>

                <div className="flex items-center justify-between text-slate-300">
                  <span>رسوم التفرغ وعقد المواصلات:</span>
                  <strong className="text-emerald-400 font-black">${carResult.transferFeesUSD}</strong>
                </div>

                <div className="pt-2 border-t border-[#262626] flex items-center justify-between">
                  <span className="font-bold text-white">إجمالي الرسوم بالدولار:</span>
                  <strong className="text-amber-400 text-base font-black">${carResult.totalEstUSD.toLocaleString()}</strong>
                </div>

                <div className="text-[11px] text-slate-400 text-left pt-1">
                  تساوي تقريباً: <span className="text-emerald-400 font-extrabold">{new Intl.NumberFormat('ar-SY').format(carResult.totalEstSYP)} ل.س</span>
                </div>
              </div>
            </div>
          )}

          <div className="text-center pt-2">
            <button
              onClick={onClose}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-8 py-2.5 rounded-xl transition shadow-md"
            >
              إغلاق الأداة
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

