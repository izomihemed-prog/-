import React, { useState } from 'react';
import { 
  X, 
  Phone, 
  Lock, 
  User, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Smartphone, 
  ArrowRight,
  KeyRound,
  Sparkles
} from 'lucide-react';
import { SYRIA_GOVERNORATES } from '../data/syriaData';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLoginSuccess: (user: UserProfile) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  onLogout
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [step, setStep] = useState<'form' | 'otp'>('form');
  
  // Form states
  const [phone, setPhone] = useState('0933123456');
  const [fullName, setFullName] = useState('');
  const [governorate, setGovernorate] = useState('دمشق');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (phone.trim().length < 8) {
      setErrorMsg('يرجى إدخال رقم هاتف سوري صحيح (مثال: 0933123456)');
      return;
    }

    if (mode === 'register' && !fullName.trim()) {
      setErrorMsg('يرجى كتابة الاسم الكامل');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 600);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 4) {
      setErrorMsg('رمز التحقق يتكون من 4 أرقام (مثال: 1234)');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const newUser: UserProfile = {
        id: 'usr-' + Date.now(),
        name: fullName.trim() || 'مستخدم سوري موثق',
        phone: phone.startsWith('+963') ? phone : `+963${phone.replace(/^0/, '')}`,
        governorate: governorate,
        isPhoneVerified: true,
        memberSince: new Date().toLocaleDateString('ar-SY', { month: 'long', year: 'numeric' }),
        avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`
      };

      onLoginSuccess(newUser);
      setStep('form');
      onClose();
    }, 700);
  };

  const handleQuickDemoLogin = () => {
    const demoUser: UserProfile = {
      id: 'usr-demo-963',
      name: 'م. أحمد الشامي',
      phone: '+963 933 554 433',
      governorate: 'دمشق',
      isPhoneVerified: true,
      memberSince: 'تموز 2026',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    };
    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#141414] border border-[#2e2e2e] rounded-2xl shadow-2xl overflow-hidden text-slate-100 dir-rtl">
        
        {/* Header bar */}
        <div className="relative p-6 bg-gradient-to-br from-[#1a1a1a] to-[#121212] border-b border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                {currentUser ? 'حسابك في إعلانات سوريا' : mode === 'login' ? 'تسجيل الدخول إلى حسابك' : 'إنشاء حساب سوري جديد'}
              </h3>
              <p className="text-[11px] text-slate-400">
                منصة المبوبات والمبيعات الأولى الموثوقة
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#222] hover:bg-[#333] text-slate-400 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {currentUser ? (
            /* Logged In View */
            <div className="space-y-5 text-right">
              <div className="flex items-center gap-4 bg-[#1e1e1e] p-4 rounded-xl border border-[#2a2a2a]">
                <div className="relative">
                  <img
                    src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                    alt={currentUser.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-amber-500"
                  />
                  {currentUser.isPhoneVerified && (
                    <span className="absolute bottom-0 right-0 bg-emerald-500 text-slate-950 p-1 rounded-full text-[10px]" title="حساب موثق">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-white text-base">{currentUser.name}</h4>
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> موثق
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono dir-ltr text-right mt-0.5">{currentUser.phone}</p>
                  <p className="text-[11px] text-amber-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> المحافظة: {currentUser.governorate}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#181818] p-3 rounded-xl border border-[#282828]">
                  <span className="text-slate-400 block text-[10px]">تاريخ الانضمام</span>
                  <span className="font-bold text-slate-200 mt-1 block">{currentUser.memberSince}</span>
                </div>
                <div className="bg-[#181818] p-3 rounded-xl border border-[#282828]">
                  <span className="text-slate-400 block text-[10px]">حالة الحساب</span>
                  <span className="font-bold text-emerald-400 mt-1 block">نشط ومفعل 100%</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="w-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4" />
                  <span>تسجيل الخروج من الحساب</span>
                </button>
              </div>
            </div>
          ) : (
            /* Auth Form (Login / Register) */
            <div>
              {/* Mode Switcher Tabs */}
              <div className="flex bg-[#1e1e1e] p-1 rounded-xl border border-[#2e2e2e] mb-5">
                <button
                  onClick={() => { setMode('login'); setStep('form'); setErrorMsg(''); }}
                  className={`flex-1 py-2 text-xs font-extrabold rounded-lg transition ${
                    mode === 'login'
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  تسجيل الدخول
                </button>
                <button
                  onClick={() => { setMode('register'); setStep('form'); setErrorMsg(''); }}
                  className={`flex-1 py-2 text-xs font-extrabold rounded-lg transition ${
                    mode === 'register'
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  حساب جديد (مجاني)
                </button>
              </div>

              {errorMsg && (
                <div className="mb-4 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs p-3 rounded-xl flex items-center gap-2">
                  <X className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {step === 'form' ? (
                <form onSubmit={handleSendOTP} className="space-y-4">
                  
                  {mode === 'register' && (
                    <>
                      {/* Name input */}
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">الاسم الكامل</label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
                          <input
                            type="text"
                            placeholder="مثال: المهندس أحمد العلي"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full bg-[#1c1c1c] border border-[#333] focus:border-amber-500 rounded-xl py-2.5 pr-9 pl-3 text-xs text-white placeholder-slate-500 focus:outline-none"
                            required
                          />
                        </div>
                      </div>

                      {/* Governorate */}
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">المحافظة</label>
                        <div className="relative">
                          <MapPin className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
                          <select
                            value={governorate}
                            onChange={(e) => setGovernorate(e.target.value)}
                            className="w-full bg-[#1c1c1c] border border-[#333] focus:border-amber-500 rounded-xl py-2.5 pr-9 pl-3 text-xs text-white focus:outline-none cursor-pointer"
                          >
                            {SYRIA_GOVERNORATES.map((gov) => (
                              <option key={gov.id} value={gov.nameAr}>{gov.nameAr}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">رقم الموبايل السوري (سيريتل / إم تي إن)</label>
                    <div className="relative flex items-center">
                      <Smartphone className="w-4 h-4 text-amber-500 absolute right-3" />
                      <input
                        type="tel"
                        placeholder="0933123456"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#1c1c1c] border border-[#333] focus:border-amber-500 rounded-xl py-2.5 pr-9 pl-12 text-xs text-white placeholder-slate-500 font-mono focus:outline-none"
                        required
                      />
                      <span className="absolute left-3 text-slate-400 text-[11px] font-mono dir-ltr">+963</span>
                    </div>
                  </div>

                  {/* Password Input */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">كلمة المرور</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-500 absolute right-3 top-3" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-[#1c1c1c] border border-[#333] focus:border-amber-500 rounded-xl py-2.5 pr-9 pl-3 text-xs text-white placeholder-slate-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-amber-500/10 transition flex items-center justify-center gap-2 mt-2"
                  >
                    {isLoading ? (
                      <span className="inline-block animate-spin font-bold">⌛ جاري المعالجة...</span>
                    ) : (
                      <>
                        <span>إرسال رمز التحقق مجاناً</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {/* Quick Demo Login Option */}
                  <div className="pt-3 border-t border-[#262626] text-center">
                    <button
                      type="button"
                      onClick={handleQuickDemoLogin}
                      className="text-xs text-amber-400 hover:text-amber-300 underline font-semibold flex items-center justify-center gap-1.5 mx-auto"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>دخول سريع فوري كحساب تجريبي موثق</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Step 2: OTP Verification */
                <form onSubmit={handleVerifyOTP} className="space-y-4 animate-fadeIn">
                  <div className="text-center bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl">
                    <KeyRound className="w-8 h-8 text-amber-400 mx-auto mb-2 animate-bounce" />
                    <h4 className="text-xs font-bold text-amber-300">تم إرسال رمز التحقق عبر الرسائل القصيرة SMS</h4>
                    <p className="text-[11px] text-slate-300 mt-1">
                      إلى الرقم: <span className="font-mono text-white font-bold">{phone}</span>
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1 text-center">
                      أدخل رمز التحقق (4 أرقام - يمكنك تجربة 1234):
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      placeholder="1234"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full bg-[#1c1c1c] border-2 border-amber-500/60 text-center tracking-[0.5em] font-mono text-lg font-bold py-3 text-amber-400 rounded-xl focus:outline-none"
                      autoFocus
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2"
                  >
                    {isLoading ? 'جاري التحقق...' : 'تأكيد الرمز وتوثيق الحساب'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="w-full text-center text-xs text-slate-400 hover:text-white py-1"
                  >
                    ← العودة وتغيير رقم الهاتف
                  </button>
                </form>
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
