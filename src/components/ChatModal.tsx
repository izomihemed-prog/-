import React, { useState, useEffect } from 'react';
import { 
  X, 
  Send, 
  Phone, 
  MessageSquare, 
  MessageCircle, 
  CheckCheck, 
  User, 
  ShieldCheck, 
  ExternalLink,
  Tag,
  Clock
} from 'lucide-react';
import { Ad, ChatConversation, ChatMessage, UserProfile } from '../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeAd: Ad | null;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  initialOfferMessage?: string;
}

const DEFAULT_CONVERSATIONS: ChatConversation[] = [
  {
    id: 'chat-101',
    adId: 'ad-101',
    adTitle: 'منظومة طاقة شمسية متكاملة 5.5 كيلو واط مع بطارية ليتيوم 200 أمبير',
    adPriceSYP: 42000000,
    adPhoto: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=300&q=80',
    sellerName: 'المهندس سامر المصري',
    sellerPhone: '+963933112233',
    sellerWhatsApp: '963933112233',
    lastMessage: 'أهلاً بك، المنظومة مكفولة لمدة 5 سنوات والتركيب متوفر في دمشق وريفها',
    lastUpdated: 'منذ 15 دقيقة',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        conversationId: 'chat-101',
        senderName: 'المهندس سامر المصري',
        senderRole: 'seller',
        text: 'السلام عليكم ورحمة الله، كيف يمكنني مساعدتك بخصوص منظومة الطاقة الشمسية؟',
        timestamp: '10:30 ص'
      },
      {
        id: 'm2',
        conversationId: 'chat-101',
        senderName: 'أنا',
        senderRole: 'me',
        text: 'وعليكم السلام، هل البطارية ليتيوم أصلي مع شاشة رقمية وهل تشمل التركيب في جرمانا؟',
        timestamp: '10:32 ص'
      },
      {
        id: 'm3',
        conversationId: 'chat-101',
        senderName: 'المهندس سامر المصري',
        senderRole: 'seller',
        text: 'أهلاً بك، المنظومة مكفولة لمدة 5 سنوات والتركيب متوفر في دمشق وريفها',
        timestamp: '10:35 ص'
      }
    ]
  }
];

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  onClose,
  activeAd,
  currentUser,
  onOpenAuth,
  initialOfferMessage
}) => {
  const [conversations, setConversations] = useState<ChatConversation[]>(() => {
    const saved = localStorage.getItem('syria_classifieds_chats');
    return saved ? JSON.parse(saved) : DEFAULT_CONVERSATIONS;
  });

  const [activeChatId, setActiveChatId] = useState<string>('');
  const [inputText, setInputText] = useState('');

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('syria_classifieds_chats', JSON.stringify(conversations));
  }, [conversations]);

  // When activeAd changes, select or create a conversation for it
  useEffect(() => {
    if (activeAd) {
      const existing = conversations.find(c => c.adId === activeAd.id);
      if (existing) {
        setActiveChatId(existing.id);
      } else {
        // Create new conversation
        const newChat: ChatConversation = {
          id: 'chat-' + Date.now(),
          adId: activeAd.id,
          adTitle: activeAd.title,
          adPriceSYP: activeAd.priceSYP,
          adPhoto: activeAd.photos[0] || '',
          sellerName: activeAd.sellerName,
          sellerPhone: activeAd.sellerPhone,
          sellerWhatsApp: activeAd.sellerWhatsApp,
          lastMessage: `مرحباً ${activeAd.sellerName}، أرغب بالاستفسار عن إعلانك`,
          lastUpdated: 'الآن',
          unreadCount: 0,
          messages: [
            {
              id: 'm-init',
              conversationId: 'chat-' + Date.now(),
              senderName: activeAd.sellerName,
              senderRole: 'seller',
              text: `أهلاً بك! يمكنك الاستفسار مباشرة عن ${activeAd.title}. سأجيبك بأسرع وقت.`,
              timestamp: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
            }
          ]
        };
        setConversations(prev => [newChat, ...prev]);
        setActiveChatId(newChat.id);
      }
    } else if (conversations.length > 0 && !activeChatId) {
      setActiveChatId(conversations[0].id);
    }
  }, [activeAd]);

  if (!isOpen) return null;

  const currentChat = conversations.find(c => c.id === activeChatId) || conversations[0];

  const handleSendMessage = (textToSend?: string) => {
    const msgText = textToSend || inputText;
    if (!msgText.trim() || !currentChat) return;

    const newMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      conversationId: currentChat.id,
      senderName: currentUser ? currentUser.name : 'أنا',
      senderRole: 'me',
      text: msgText.trim(),
      timestamp: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
    };

    setConversations(prev => prev.map(c => {
      if (c.id === currentChat.id) {
        return {
          ...c,
          lastMessage: msgText.trim(),
          lastUpdated: 'الآن',
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    }));

    setInputText('');

    // Simulate auto-reply from seller
    setTimeout(() => {
      const autoReplyText = `شكراً لرسالتك! متواجد حالياً ويمكننا الاتصال هاتفياً على ${currentChat.sellerPhone} لمناقشة التفاصيل والمعاينة.`;
      const replyMsg: ChatMessage = {
        id: 'reply-' + Date.now(),
        conversationId: currentChat.id,
        senderName: currentChat.sellerName,
        senderRole: 'seller',
        text: autoReplyText,
        timestamp: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
      };

      setConversations(prev => prev.map(c => {
        if (c.id === currentChat.id) {
          return {
            ...c,
            lastMessage: autoReplyText,
            lastUpdated: 'الآن',
            messages: [...c.messages, replyMsg]
          };
        }
        return c;
      }));
    }, 1200);
  };

  const quickReplies = [
    'هل المنتج ما زال متوفراً؟',
    'ما هو السعر النهائي بالليرة السورية؟',
    'هل المعاينة متوفرة اليوم في دمشق؟',
    'هل السعر شامل التوصيل أو التركيب؟'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl h-[85vh] bg-[#121212] border border-[#2a2a2a] rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row text-slate-100 dir-rtl">
        
        {/* Sidebar: Conversation List */}
        <div className="w-full md:w-80 bg-[#161616] border-b md:border-b-0 md:border-l border-[#262626] flex flex-col shrink-0">
          
          <div className="p-4 bg-[#1a1a1a] border-b border-[#262626] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-400" />
              <h3 className="font-extrabold text-sm text-white">المحادثات والرسائل الفورية</h3>
            </div>
            <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
              مباشر
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#222]">
            {conversations.map((chat) => {
              const isSelected = chat.id === activeChatId;
              return (
                <button
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`w-full p-3.5 text-right transition flex items-start gap-3 ${
                    isSelected ? 'bg-amber-500/10 border-r-4 border-amber-500' : 'hover:bg-[#1f1f1f]'
                  }`}
                >
                  <img
                    src={chat.adPhoto}
                    alt={chat.adTitle}
                    className="w-11 h-11 rounded-lg object-cover shrink-0 border border-[#333]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="font-bold text-xs text-white truncate">{chat.sellerName}</span>
                      <span className="text-[10px] text-slate-500 font-mono shrink-0">{chat.lastUpdated}</span>
                    </div>
                    <p className="text-[11px] text-amber-400 font-semibold truncate">{chat.adTitle}</p>
                    <p className="text-[11px] text-slate-400 truncate mt-1">{chat.lastMessage}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {!currentUser && (
            <div className="p-3 bg-amber-500/10 border-t border-amber-500/20 text-center">
              <p className="text-[11px] text-amber-300 font-medium mb-2">سجل دخولك لحفظ المحادثات على كافة أجهزتك</p>
              <button
                onClick={onOpenAuth}
                className="w-full bg-amber-500 text-slate-950 text-xs font-extrabold py-1.5 rounded-lg"
              >
                تسجيل الدخول الآن
              </button>
            </div>
          )}
        </div>

        {/* Main Chat Area */}
        {currentChat ? (
          <div className="flex-1 flex flex-col h-full bg-[#0e0e0e]">
            
            {/* Chat Top Header */}
            <div className="p-3.5 bg-[#161616] border-b border-[#262626] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={currentChat.adPhoto}
                  alt={currentChat.adTitle}
                  className="w-10 h-10 rounded-lg object-cover border border-[#333]"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-2">
                    {currentChat.sellerName}
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold px-1.5 py-0.2 rounded flex items-center gap-0.5">
                      <ShieldCheck className="w-2.5 h-2.5" /> بائع معتمد
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate max-w-md">{currentChat.adTitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Direct Call */}
                <a
                  href={`tel:${currentChat.sellerPhone}`}
                  className="p-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 rounded-lg border border-emerald-500/30 text-xs font-bold flex items-center gap-1 transition"
                  title="اتصال هاتفي"
                >
                  <Phone className="w-4 h-4" />
                  <span className="hidden sm:inline">اتصال</span>
                </a>

                {/* WhatsApp button */}
                <a
                  href={`https://wa.me/${currentChat.sellerWhatsApp}?text=${encodeURIComponent(`مرحباً ${currentChat.sellerName}، أود الاستفسار عن إعلان: ${currentChat.adTitle}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 rounded-lg border border-green-500/30 text-xs font-bold flex items-center gap-1 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="hidden sm:inline">واتساب</span>
                </a>

                <button
                  onClick={onClose}
                  className="p-2 bg-[#222] hover:bg-[#333] text-slate-400 hover:text-white rounded-lg transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Price banner */}
            <div className="bg-[#181818] px-4 py-2 border-b border-[#222] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                <span>السعر المطلوب:</span>
                <span className="font-extrabold text-amber-400">{currentChat.adPriceSYP.toLocaleString('ar-EG')} ل.س</span>
              </div>
              <span className="text-[10px] text-slate-500">تواصل آمن ومباشر</span>
            </div>

            {/* Chat Messages List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0d0d0d]">
              {currentChat.messages.map((msg) => {
                const isMe = msg.senderRole === 'me';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                        isMe
                          ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none shadow-md'
                          : 'bg-[#1f1f1f] border border-[#2e2e2e] text-slate-100 rounded-tl-none'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <div className={`flex items-center justify-end gap-1 mt-1 text-[9px] ${isMe ? 'text-slate-800 font-bold' : 'text-slate-400'}`}>
                        <span>{msg.timestamp}</span>
                        {isMe && <CheckCheck className="w-3 h-3 text-slate-900" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Reply Chips */}
            <div className="px-3 py-2 bg-[#141414] border-t border-[#222] flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[10px] text-slate-500 font-bold shrink-0">ردود سريعة:</span>
              {quickReplies.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(reply)}
                  className="bg-[#202020] hover:bg-[#282828] text-amber-300 border border-[#333] hover:border-amber-500/40 text-[11px] px-2.5 py-1 rounded-full whitespace-nowrap transition shrink-0"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-[#161616] border-t border-[#262626]">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="اكتب رسالتك للبائع هنا..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 bg-[#202020] border border-[#333] focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 text-xs"
                >
                  <span>إرسال</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-500 text-xs">
            اختر محادثة من القائمة
          </div>
        )}

      </div>
    </div>
  );
};
