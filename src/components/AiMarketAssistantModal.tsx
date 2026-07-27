import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  HelpCircle, 
  RefreshCw, 
  Copy, 
  Check, 
  ShieldCheck, 
  Sun, 
  Car, 
  Home, 
  Lightbulb 
} from 'lucide-react';
import { Ad } from '../types';

interface AiMarketAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  contextAd?: Ad | null;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const QUICK_QUESTIONS = [
  { icon: Sun, label: 'أسعار الطاقة الشمسية 5.5KVA و 3KVA في سوريا' },
  { icon: Car, label: 'نصائح معاينة السيارات المستعملة قبل البيع' },
  { icon: Home, label: 'ما فرق الطابو الأخضر 24 سهم عن حكم المحكمة؟' },
  { icon: ShieldCheck, label: 'كيف أضمن حق المعاينة والأمان عند الشراء؟' },
];

export const AiMarketAssistantModal: React.FC<AiMarketAssistantModalProps> = ({
  isOpen,
  onClose,
  contextAd
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: contextAd
        ? `أهلاً بك! أنا مستشار السوق السوري الذكي بـ Gemini. أستطيع مساعدتك وتقييم إعلان "${contextAd.title}" المعروض بـ ${contextAd.priceSYP.toLocaleString('ar-SY')} ل.س، وإعطائك نصائح الفحص والمعاينة.`
        : 'أهلاً بك في مستشار السوق السوري الذكي بذكاء Gemini! إسألني عن أسعار أجهزة الطاقة الشمسية، السيارات، العقارات، والموبايلات، أو نصائح التفاوض والفحص في أي محافظة سورية.',
      timestamp: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-market-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: query,
          contextAd: contextAd || null
        })
      });

      const data = await res.json();
      const aiReply = data.reply || 'عذراً، حدث خطأ في الحصول على رد المستشار. يرجى المحاولة مرة أخرى.';

      const aiMsg: ChatMessage = {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: 'err-' + Date.now(),
          sender: 'ai',
          text: 'تعذر الاتصال بالخادم الرئيسي لمستشار Gemini. يرجى التأكد من الاتصال بالإنترنت والتحقق مجدداً.',
          timestamp: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md dir-rtl animate-in fade-in duration-200">
      <div className="bg-[#12141c] border border-slate-800 w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col h-[90vh] sm:h-[80vh] overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-[#1e1b2e] p-4 border-b border-slate-800/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-100">
                  مستشار السوق السوري الذكي
                </h2>
                <span className="bg-amber-500/20 text-amber-300 text-[10px] font-black px-2 py-0.5 rounded-full border border-amber-500/40">
                  مدعوم بـ Gemini 3.6
                </span>
              </div>
              <p className="text-xs text-slate-400">
                استشارات الأسعار، نصائح فحص المنظومات، أوراق العقارات والسيارات
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Context Banner if opened from specific ad */}
        {contextAd && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2.5 text-xs text-amber-200 flex items-center justify-between">
            <div className="flex items-center gap-2 truncate">
              <span className="font-bold">الإعلان المستهدف:</span>
              <span className="truncate text-slate-200">{contextAd.title}</span>
            </div>
            <span className="font-extrabold text-amber-400 shrink-0">
              {contextAd.priceSYP.toLocaleString('ar-SY')} ل.س
            </span>
          </div>
        )}

        {/* Chat History */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#0d0e14]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[88%] ${
                msg.sender === 'user' ? 'mr-auto flex-row-reverse' : 'ml-auto'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-slate-950 font-extrabold'
                    : 'bg-indigo-600/30 border border-indigo-500/40 text-indigo-300'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className="space-y-1">
                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-amber-500 text-slate-950 font-bold rounded-tl-none'
                      : 'bg-[#181a24] text-slate-200 border border-slate-800 rounded-tr-none'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                <div className={`flex items-center gap-2 text-[10px] text-slate-500 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                  <span>{msg.timestamp}</span>
                  {msg.sender === 'ai' && (
                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="hover:text-amber-400 transition flex items-center gap-1"
                      title="نسخ الإجابة"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>نسخ</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3 bg-[#181a24] p-3 rounded-2xl border border-slate-800 max-w-fit">
              <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />
              <span className="text-xs text-slate-300 font-semibold">
                جاري تحليل البيانات وإعداد رد المستشار...
              </span>
            </div>
          )}
        </div>

        {/* Quick Suggested Questions Bar */}
        <div className="bg-[#141620] px-3 py-2 border-t border-slate-800 shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1.5 font-bold">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>أسئلة شائعة تهمك:</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {QUICK_QUESTIONS.map((q, idx) => {
              const Icon = q.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q.label)}
                  disabled={isLoading}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-700/80 hover:border-amber-500/40 text-[11px] font-semibold px-2.5 py-1 rounded-xl whitespace-nowrap transition flex items-center gap-1.5 shrink-0"
                >
                  <Icon className="w-3 h-3 text-amber-400" />
                  <span>{q.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#12141c] border-t border-slate-800 shrink-0 flex items-center gap-2">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="اسأل مستشار السوق عن الأسعار، المعاينة، أجهزة الطاقة..."
            className="flex-1 bg-slate-900 border border-slate-700 text-slate-100 placeholder-slate-500 text-xs sm:text-sm rounded-2xl px-4 py-3 focus:outline-none focus:border-amber-500 transition"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputQuery.trim() || isLoading}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black p-3 rounded-2xl transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center shrink-0 shadow-lg"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
