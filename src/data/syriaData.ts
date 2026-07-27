import { Category, Governorate, Ad } from '../types';

export const SYRIA_GOVERNORATES: Governorate[] = [
  {
    id: 'damascus',
    nameAr: 'دمشق',
    districts: ['المزة', 'المالكي', 'الشعلان', 'أبو رمانة', 'كفرسوسة', 'الميدان', 'المهاجرين', 'ركن الدين', 'القصاع', 'مشروع دمّر', 'باب توما', 'البرامكة']
  },
  {
    id: 'rif_dimashq',
    nameAr: 'ريف دمشق',
    districts: ['جرمانا', 'صحنايا', 'اشرفية صحنايا', 'قدسيا', 'الضاحية', 'السيدة زينب', 'التل', 'القطيفة', 'الزبداني', 'جديدة عرطوز']
  },
  {
    id: 'aleppo',
    nameAr: 'حلب',
    districts: ['الشهباء', 'الجميلية', 'المرديان', 'الفرقان', 'المحافظة', 'حلب الجديدة', 'السريان', 'صلاح الدين', 'الزهراء', 'العزيزية']
  },
  {
    id: 'homs',
    nameAr: 'حمص',
    districts: ['الحمراء', 'Inshaat (الإنشاءات)', 'الوعر', 'عكرمة', 'الزهراء', 'المحطة', 'الدبلان', 'جورة الشياح']
  },
  {
    id: 'latakia',
    nameAr: 'اللاذقية',
    districts: ['الكورنيش الغربي', 'مشروع الصليبة', 'الزراعة', 'مشروع شريتح', 'الأوقاف', 'مارتقلا', 'سقوبين', 'الشاطئ الأزرق']
  },
  {
    id: 'hama',
    nameAr: 'حماة',
    districts: ['الحاضر', 'طريق حلب', 'العليليات', 'الشريعة', 'القصور', 'أبو الفداء', 'جنوب الملعب']
  },
  {
    id: 'tartus',
    nameAr: 'طرطوس',
    districts: ['الكورنيش البحري', 'المشروع السادس', 'شارع الثورة', 'الغمقة', 'حي الإنشاءات', 'البرانية', 'صافيتا']
  },
  {
    id: 'daraa',
    nameAr: 'درعا',
    districts: ['درعا المحطة', 'درعا البلد', 'الصنمين', 'إزرع', 'طفس']
  },
  {
    id: 'suwayda',
    nameAr: 'السويداء',
    districts: ['حي التدفئة', 'شارع الجلاء', 'القريا', 'شهبا', 'صلخد']
  },
  {
    id: 'deir_ezzor',
    nameAr: 'دير الزور',
    districts: ['حي القصور', 'الجورة', 'الموظفين', 'شارع سينما فؤاد']
  },
  {
    id: 'hasakah',
    nameAr: 'الحسكة',
    districts: ['القامشلي', 'الحسكة المدينة', 'حي العزيزية', 'حي غويران']
  },
  {
    id: 'idlib',
    nameAr: 'إدلب',
    districts: ['إدلب المدينة', 'معرة النعمان', 'أريحا', 'سرمدا']
  },
  {
    id: 'raqqa',
    nameAr: 'الرقة',
    districts: ['الرقة المدينة', 'شارع تل أبيض', 'حي الثكنة']
  },
  {
    id: 'quneitra',
    nameAr: 'القنيطرة',
    districts: ['خان أرنبة', 'مدينة البعث']
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'solar',
    nameAr: 'طاقة شمسية وانفرترات',
    icon: 'Sun',
    count: 142,
    color: 'amber',
    subcategories: ['أنظمة طاقة كاملة', 'إنفرترات شمسية', 'بطاريات ليتيوم وجل', ' ألواح شمسية', 'منظمات شحن']
  },
  {
    id: 'vehicles',
    nameAr: 'سيارات ومركبات',
    icon: 'Car',
    count: 289,
    color: 'blue',
    subcategories: ['سيارات للبيع', 'سيارات للإيجار', 'قطع غيار وإكسسوارات', 'دراجات نارية', 'شاحنات وآليات']
  },
  {
    id: 'realestate',
    nameAr: 'عقارات للبيع والإيجار',
    icon: 'Home',
    count: 315,
    color: 'emerald',
    subcategories: ['شقق للبيع', 'شقق للإيجار', 'محلات ومكاتب', 'أراضي ومزارع', 'فيلا وفلل صيفية']
  },
  {
    id: 'electronics',
    nameAr: 'موبايلات وإلكترونيات',
    icon: 'Smartphone',
    count: 420,
    color: 'purple',
    subcategories: ['هواتف ذكية', 'كمبيوتر ولا any لاب توب', 'شاشات ورسيفرات', 'إكسسوارات وسماعات']
  },
  {
    id: 'furniture',
    nameAr: 'أثاث وأجهزة منزلية',
    icon: 'Armchair',
    count: 198,
    color: 'orange',
    subcategories: ['غرف نوم', 'صالونات وطاولات', 'ثلاجات وغسالات', 'مكيفات ومراوح', 'أدوات مطبخ']
  },
  {
    id: 'jobs',
    nameAr: 'وظائف وخدمات',
    icon: 'Briefcase',
    count: 110,
    color: 'teal',
    subcategories: ['وظائف شاغرة', 'خدمات صيانة ونقل', 'دروس خصوصية', 'برمجة وتصميم', 'استشارات قانونية']
  },
  {
    id: 'fashion',
    nameAr: 'موضة وملابس',
    icon: 'ShoppingBag',
    count: 85,
    color: 'pink',
    subcategories: ['ملابس رجالية', 'ملابس نسائية', 'ساعات وأكسسوارات', 'أحذية وحقائب']
  },
  {
    id: 'agriculture',
    nameAr: 'زراعة ومواشي',
    icon: 'Tractor',
    count: 64,
    color: 'green',
    subcategories: ['معدات زراعية', 'أسمدة وبذور', 'مواشي وطيور', 'زيت زيتون ومنتجات بلدي']
  }
];

export const INITIAL_ADS: Ad[] = [
  {
    id: 'ad-101',
    title: 'منظومة طاقة شمسية متكاملة 5.5 كيلو واط مع بطارية ليتيوم 200 أمبير',
    categoryId: 'solar',
    categoryName: 'طاقة شمسية وانفرترات',
    governorate: 'دمشق',
    cityDistrict: 'المزة - فيلات شرقية',
    priceSYP: 42000000,
    priceUSD: 2800,
    isNegotiable: true,
    condition: 'جديد',
    description: 'منظومة طاقة شمسية ممتازة تشغل مكيف 1.5 طن + ثلاجة + شاشة + إنارة كاملة للبيت بشكل مستمر. تتضمن: إنفرتر هجين 5.5KW ماركة Felicity، بطارية ليتيوم LiFePO4 سعة 200Ah مع شاشة ديجيتال، 6 ألواح طاقة شمسية 550 واط مونو، قواطع وحمايات هيدروليكية مع شاسيه سكة ألمنيوم.',
    photos: [
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=80'
    ],
    sellerName: 'المهندس سامر المصري',
    sellerPhone: '+963933112233',
    sellerWhatsApp: '963933112233',
    createdAt: '2026-07-25T14:30:00Z',
    isFeatured: true,
    status: 'active',
    views: 482,
    likesCount: 39,
    specs: [
      { label: 'الاستطاعة', value: '5.5 KVA / 5500W' },
      { label: 'نوع البطارية', value: 'ليتيوم LiFePO4 (6000 دورة تفريغ)' },
      { label: 'عدد الألواح', value: '6 ألواح 550W' },
      { label: 'الكفالة', value: '5 سنوات على الألواح والبطارية' }
    ]
  },
  {
    id: 'ad-102',
    title: 'شقة سكنية إكساء سوبر ديلوكس للبيع في المزة اتستراد مفروشة',
    categoryId: 'realestate',
    categoryName: 'عقارات للبيع والإيجار',
    governorate: 'دمشق',
    cityDistrict: 'المزة - الاتستراد الرئيسي',
    priceSYP: 2400000000,
    priceUSD: 160000,
    isNegotiable: true,
    condition: 'جديد',
    description: 'شقة فاخرة للبيع على اتستراد المزة الرئيسي، المساحة 165 متر مربع، طابق ثالث مع آسانسير شغال 24/7 على خط طاقة شمسية للبناء. تتألف من 3 غرف نوم وصالون واسع مع بلكون مطل على الاتستراد، حمامين، مطبخ أميركي مجهز بالكامل بأحدث الأجهزة الكهربائية. إكساء رخام وبلاط اسباني.',
    photos: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80'
    ],
    sellerName: 'مكتب المزة العقاري',
    sellerPhone: '+963944556677',
    sellerWhatsApp: '963944556677',
    createdAt: '2026-07-26T09:15:00Z',
    isFeatured: true,
    status: 'active',
    views: 820,
    likesCount: 64,
    specs: [
      { label: 'المساحة', value: '165 م²' },
      { label: 'عدد الغرف', value: '3 نوم + صالون كبير' },
      { label: 'الطابق', value: 'الطابق الثالث مع مصعد' },
      { label: 'الملكية', value: 'طابو أخضر 2400 سهم' }
    ]
  },
  {
    id: 'ad-103',
    title: 'بي إم دبليو BMW 528i موديل 2014 خالية العلام بخاخ شركة',
    categoryId: 'vehicles',
    categoryName: 'سيارات ومركبات',
    governorate: 'حلب',
    cityDistrict: 'الشهباء - شارع المرديان',
    priceSYP: 375000000,
    priceUSD: 25000,
    isNegotiable: false,
    condition: 'مستعمل بحالة الممتاز',
    description: 'BMW 528i كاملة المواصفات رقم 1. محرك twin turbo 4 cylinder بحالة الوكالة. فتحة سقف، فرام برمبو، فرش جلد طبيعي بني بيج، شاشة كبيرة مع نبيجيشن ومستشعرات 360، كاميرا خلفية، بصمة دخول وتشغيل، صيانة دورية بالمركز المعتمد، السيارة خالية من الداخل تماماً وبخ قطعتين نظافة من الخارج.',
    photos: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80'
    ],
    sellerName: 'معرض الشهباء للسيارات',
    sellerPhone: '+963955889900',
    sellerWhatsApp: '963955889900',
    createdAt: '2026-07-24T18:00:00Z',
    isFeatured: true,
    status: 'active',
    views: 610,
    likesCount: 51,
    specs: [
      { label: 'سنة الصنع', value: '2014' },
      { label: 'سعة المحرك', value: '2.0L TwinPower Turbo' },
      { label: 'المسافة المقطوعة', value: '112,000 كم' },
      { label: 'ناقل الحركة', value: 'أوتوماتيك 8 سرعات Steptronic' }
    ]
  },
  {
    id: 'ad-104',
    title: 'آيفون 15 بروماكس iPhone 15 Pro Max سعة 256GB مجمرك رسمي',
    categoryId: 'electronics',
    categoryName: 'موبايلات وإلكترونيات',
    governorate: 'اللاذقية',
    cityDistrict: 'الكورنيش الغربي',
    priceSYP: 21500000,
    priceUSD: 1430,
    isNegotiable: true,
    condition: 'مستعمل بحالة الممتاز',
    description: 'جهاز iPhone 15 Pro Max لون تيتانيوم طبيعي (Natural Titanium)، ذاكرة 256GB. مجمرك رسمياً على الشريكتين السوريتين سيريتل ومطبوع بالكرتونة. نسبة البطارية 94%، الخدوش صفر، مع كامل ملحقاته الأصلية وكفر هيدروجيل حماية للشاشة.',
    photos: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=80'
    ],
    sellerName: 'محل الساحل للاتصالات',
    sellerPhone: '+963988112244',
    sellerWhatsApp: '963988112244',
    createdAt: '2026-07-26T11:00:00Z',
    isFeatured: false,
    status: 'active',
    views: 310,
    likesCount: 22,
    specs: [
      { label: 'الذاكرة', value: '256 جيجابايت' },
      { label: 'الشرائح', value: 'eSIM + شريحة الفيزيائية (مجمرك)' },
      { label: 'حالة البطارية', value: '94%' },
      { label: 'اللون', value: 'Natural Titanium' }
    ]
  },
  {
    id: 'ad-105',
    title: 'غرفة نوم جوز مع خزانة سحب ضخمة وطاولة تسريحة - خشب زان سورياً',
    categoryId: 'furniture',
    categoryName: 'أثاث وأجهزة منزلية',
    governorate: 'حمص',
    cityDistrict: 'حي الحمراء',
    priceSYP: 18500000,
    priceUSD: 1230,
    isNegotiable: true,
    condition: 'جديد',
    description: 'غرفة نوم كاملة موديل مودرن تصنيع ورشات دمشق من خشب الزان والسويد المتين. تتكون من سرير مزدوج 180×200 سم مع ظهر تنجيد قماش مخمل راقي، خزانة 6 أبواب سحب هيدروليك مع مرايا، 2 كومودينة، وطاولة تسريحة مع إضاءة LED دافئة. التوصيل والتركيب مجاني داخل مدينة حمص.',
    photos: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80'
    ],
    sellerName: 'مفروشات أورنينا',
    sellerPhone: '+963966332211',
    sellerWhatsApp: '963966332211',
    createdAt: '2026-07-23T16:20:00Z',
    isFeatured: false,
    status: 'active',
    views: 215,
    likesCount: 18,
    specs: [
      { label: 'نوع الخشب', value: 'زان أحمر + معاكس سويدي 18 ملم' },
      { label: 'القطع', value: 'سرير + خزانة سحب + 2 كومودينة + تسريحة' },
      { label: 'الضمان', value: '3 سنوات ضد عيوب التصنيع' }
    ]
  },
  {
    id: 'ad-106',
    title: 'مطلوب محاسب رئيسي للعمل بشركة تجارية في دمشق براتب مجزي',
    categoryId: 'jobs',
    categoryName: 'وظائف وخدمات',
    governorate: 'دمشق',
    cityDistrict: 'الشعلان - قرب الحديقة',
    priceSYP: 0,
    priceUSD: 450,
    isNegotiable: true,
    condition: 'جديد',
    description: 'تعلن شركة استيراد وتصدير عن حاجتها لمحاسب رئيسي خبرة لا تقل عن 4 سنوات في المحاسبة المالية، إعداد الميزانيات وقوائم الدخل، واستخدام برنامج الأمين للمحاسبة. الدوام من 8:30 صباحاً حتى 4:30 عصراً. راتب يبدأ من 450$ مع حوافز شهرياً ووسيلة نقل مساعدة.',
    photos: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80'
    ],
    sellerName: 'إدارة الموارد البشرية - شركة الأمل',
    sellerPhone: '+963999441122',
    sellerWhatsApp: '963999441122',
    createdAt: '2026-07-26T08:00:00Z',
    isFeatured: false,
    status: 'active',
    views: 530,
    likesCount: 42,
    specs: [
      { label: 'نوع العقد', value: 'دوام كامل' },
      { label: 'الخبرة المطلوبة', value: '4+ سنوات' },
      { label: 'البرامج', value: 'برنامج الأمين / الإداري' }
    ]
  },
  {
    id: 'ad-107',
    title: 'مولدة كهرباء ديزل 15 KVA كتم صوت مع لوحة ATS تحويل أوتوماتيكي',
    categoryId: 'solar',
    categoryName: 'طاقة شمسية وانفرترات',
    governorate: 'طرطوس',
    cityDistrict: 'المشروع السادس',
    priceSYP: 65000000,
    priceUSD: 4300,
    isNegotiable: true,
    condition: 'جديد',
    description: 'مولدة ديزل كاتم صوت ماركة PERKINS استطاعة 15 KVA حقيقي. تشغل ورشة أو بناء كامل أو مطعم. تحتوي على لوحة ATS للتحويل التلقائي عند انقطاع أو عودة التيار الكهربائي، خزان وقود سعة 60 ليتر، واستهلاك اقتصادي للمازوت.',
    photos: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80'
    ],
    sellerName: 'مؤسسة الساحل للطاقة',
    sellerPhone: '+963933887766',
    sellerWhatsApp: '963933887766',
    createdAt: '2026-07-22T10:45:00Z',
    isFeatured: false,
    status: 'active',
    views: 195,
    likesCount: 15,
    specs: [
      { label: 'الاستطاعة', value: '15 KVA / 12 KW' },
      { label: 'نوع الوقود', value: 'ديزل / مازوت' },
      { label: 'مستوى الصوت', value: 'كاتم صوت ممتاز (Super Silent)' }
    ]
  },
  {
    id: 'ad-108',
    title: 'زيت زيتون بلدي بكر ممتاز عالي الجودة - كفالة قطاف موسم اللاذقية',
    categoryId: 'agriculture',
    categoryName: 'زراعة ومواشي',
    governorate: 'اللاذقية',
    cityDistrict: 'قرى الحافة والبهلولية',
    priceSYP: 1350000,
    priceUSD: 90,
    isNegotiable: false,
    condition: 'جديد',
    description: 'تنكة زيت زيتون بلدي بكر صافي 100% سعة 16 ليتر صافي. عصرة أولى على البارد بدون أي إضافات، درجة الحموضة (الأسيد) أقل من 0.7%. طعم ونكهة ممتازة مضمونة ومفحوصة مخبرياً. يتوفر شحن لكافة المحافظات السورية (دمشق، حلب، حمص، حماة).',
    photos: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1541256942802-7b29531f0df8?auto=format&fit=crop&w=1000&q=80'
    ],
    sellerName: 'معاصر جبال الساحل',
    sellerPhone: '+963944123987',
    sellerWhatsApp: '963944123987',
    createdAt: '2026-07-25T19:00:00Z',
    isFeatured: true,
    status: 'active',
    views: 390,
    likesCount: 47,
    specs: [
      { label: 'الحجم', value: 'تنكة 16 ليتر صافي' },
      { label: 'نوع العصر', value: 'عصر بارد حديث' },
      { label: 'نسبة الحموضة', value: 'أقل من 0.7% (بكر ممتاز)' }
    ]
  }
];

export const SYRIA_SAFETY_TIPS = [
  'قم بمعاينة السلعة وفحصها شخصياً في مكان عام ومزدحم قبل تسليم أي مبلغ.',
  'لا تقم بتحويل مبالغ مالية أو عربون إلكترونياً قبل تأكيد وجود المنتج ومطابقته للمواصفات.',
  'افحص أجهزة الطاقة الشمسية والبطاريات والإنفرترات لدى فني مختص للتأكد من حالة الكفالة.',
  'في معاملات العقارات والسيارات، تأكد من صحة أوراق الملكية والطابو والوكالات العدلية بنفسك.'
];

export const SYRIA_STATS = {
  totalAdsCount: 18450,
  activeUsersCount: 9200,
  dailyNewAds: 640,
  governoratesCovered: 14
};

// Current SYP to USD Exchange Rate helper indicator (indicative market guidance)
export const ESTIMATED_SYP_USD_RATE = 15000;
