export type PageId =
  | 'overview'
  | 'grass'
  | 'wafra'
  | 'recycle'
  | 'partners'
  | 'impact';

export type WingId = 'grass' | 'recycle';
export type Tone = 'teal' | 'gold' | 'coral' | 'green';
export type IconKey =
  | 'home'
  | 'leaf'
  | 'basket'
  | 'recycle'
  | 'users'
  | 'chart'
  | 'water'
  | 'target'
  | 'store'
  | 'building'
  | 'utensils'
  | 'compass'
  | 'sprout'
  | 'layers';

export const ASSETS = {
  brandEmblem:
    './assets/aistudio/_________________-__-_______.__.____-removebg-preview_6b03c956.png',
  rooftopFarm: './src/assets/images/ghiras_rooftop_farm_1797690238236.jpg',
  vegBox: './src/assets/images/wafra_veg_box_1797690238543.jpg',
  hotelMeals: './src/assets/images/wafra_hotel_meals_1797690237809.jpg',
  figJam: './src/assets/images/wafra_fig_jam_1797690236810.jpg',
  hydroHerbs: './src/assets/images/wafra_hydro_herbs_1797690237420.jpg',
} as const;

export interface NavItem {
  id: PageId;
  label: string;
  shortLabel: string;
  icon: IconKey;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'نظرة عامة', shortLabel: 'الرئيسية', icon: 'home' },
  { id: 'grass', label: 'غِراس', shortLabel: 'غِراس', icon: 'leaf' },
  { id: 'wafra', label: 'وَفرة', shortLabel: 'وَفرة', icon: 'basket' },
  { id: 'recycle', label: 'تَدوير', shortLabel: 'تَدوير', icon: 'recycle' },
  { id: 'partners', label: 'الشركاء', shortLabel: 'الشركاء', icon: 'users' },
  { id: 'impact', label: 'الأثر', shortLabel: 'الأثر', icon: 'chart' },
];

export interface KpiItem {
  id: string;
  value: string;
  label: string;
  detail: string;
  target: string;
  trend: string;
  progress: number;
  icon: IconKey;
  tone: Tone;
  wing: PageId;
  explanation: string;
}

export const OVERVIEW_KPIS: KpiItem[] = [
  {
    id: 'water',
    value: '90%',
    label: 'خفض استهلاك المياه',
    detail: 'عبر وحدات الزراعة المائية المغلقة',
    target: 'مستهدف 2026',
    trend: '+8.4%',
    progress: 86,
    icon: 'water',
    tone: 'teal',
    wing: 'grass',
    explanation:
      'تُعيد وحدات غِراس تدوير المحلول المغذي داخل دائرة مغلقة، مما يخفض الهدر بالتبخر والرشح السطحي بنسبة تصل إلى 90% مقارنة بالزراعة التقليدية.',
  },
  {
    id: 'loss',
    value: '35–50%',
    label: 'خفض الفقد الغذائي',
    detail: 'في الفنادق والمتاجر الشريكة',
    target: 'مستهدف 2026',
    trend: '+11.2%',
    progress: 74,
    icon: 'recycle',
    tone: 'gold',
    wing: 'wafra',
    explanation:
      'يربط جناح وَفرة الفائض الصالح للاستهلاك بالجمعيات والأسر قبل انتهاء صلاحيته، بينما يُحوَّل المتبقي إلى سماد عضوي عبر جناح تَدوير.',
  },
  {
    id: 'budget',
    value: '20–30%',
    label: 'توفير في ميزانية الغذاء',
    detail: 'للأسر والمجتمع المحلي',
    target: 'مستهدف 2026',
    trend: '+6.8%',
    progress: 68,
    icon: 'basket',
    tone: 'coral',
    wing: 'wafra',
    explanation:
      'تمنح سلال الفائض الموسمية وخصومات ما قبل الصلاحية الأسر إمكانية الحصول على غذاء طازج بأسعار مخفضة مع تتبع مباشر لقيمة التوفير.',
  },
];

export interface WingTrack {
  id: string;
  title: string;
  text: string;
  status: string;
  icon: IconKey;
  details: string;
  metric: string;
}

export interface WingData {
  id: WingId;
  eyebrow: string;
  title: string;
  description: string;
  icon: IconKey;
  tone: 'teal' | 'coral';
  baseMetric: number;
  metricUnit: string;
  metricLabel: string;
  progress: number;
  insightTitle: string;
  insightBody: string;
  insightActionText: string;
  insightDetail: string;
  tracks: WingTrack[];
}

export const WINGS_DATA: Record<WingId, WingData> = {
  grass: {
    id: 'grass',
    eyebrow: 'جناح غِراس',
    title: 'الزراعة الحضرية الذكية',
    description:
      'نحوّل المساحات الحضرية والأسرية إلى وحدات إنتاجية مرشدة، من التخطيط بالواقع المعزز إلى التشخيص الذكي للنبات.',
    icon: 'leaf',
    tone: 'teal',
    baseMetric: 1248,
    metricUnit: 'وحدة',
    metricLabel: 'وحدة زراعية نشطة',
    progress: 76,
    insightTitle: 'هناك 12 وحدة قريبة من مستوى الإنتاج الأمثل.',
    insightBody:
      'اقتراح دِيم مبني على قراءات الرطوبة ودورات الإضاءة خلال الأسبوع الجاري.',
    insightActionText: 'عرض التوصية',
    insightDetail:
      'جدولة زيارة معايرة سريعة لوحدات غِراس (04، 08، 11) وضبط نسبة المغذيات سيرفع إنتاجية الورقيات بنسبة تقديرية تصل إلى 14% هذا الأسبوع.',
    tracks: [
      {
        id: 'hydro',
        title: 'الزراعة المائية بالأسطح',
        text: 'استغلال الشرفات والأسطح بوحدات مائية توفر 90% من المياه.',
        status: 'جاهز للتوسع',
        icon: 'water',
        metric: '42 مزرعة سطح',
        details:
          'تعمل الأبراج المائية العمودية بمضخات منخفضة الطاقة وحساسات قياس ملوحة ودرجة حموضة تلقائية، مع إعادة تغذية دورية بالسماد السائل المستخلص من جناح تَدوير.',
      },
      {
        id: 'diagnosis',
        title: 'التشخيص الذكي للنبات',
        text: 'كشف مبكر للأمراض والنقص الغذائي عبر صور الأوراق.',
        status: 'قيد التجربة',
        icon: 'sprout',
        metric: 'دقة فحص 91%',
        details:
          'يساعد هذا المسار المزارعين الحضريين على رصد اصفرار الأوراق أو نقص الحديد والمغنيسيوم قبل تفاقمه، مع إرسال خطة معالجة عضوية خطوة بخطوة.',
      },
      {
        id: 'ar-plan',
        title: 'المعاينة بالواقع المعزز',
        text: 'تخطيط تفاعلي للمساحات المنزلية قبل التركيب لضمان الكفاءة.',
        status: 'إصدار جديد',
        icon: 'compass',
        metric: '180 مخططًا منزليًا',
        details:
          'يمكن للأسر معاينة تموضع الأبراج الزراعية واتجاه أشعة الشمس على شرفاتها قبل طلب التركيب، لتقليص التكلفة وتحقيق أعلى كثافة إنتاج.',
      },
    ],
  },
  recycle: {
    id: 'recycle',
    eyebrow: 'جناح تَدوير',
    title: 'الصناعات التحويلية والسماد',
    description:
      'المخرجات غير المباعة لا تنتهي؛ تتحول إلى منتجات غذائية جديدة وسماد عضوي يغذي جناح غِراس من جديد.',
    icon: 'recycle',
    tone: 'coral',
    baseMetric: 18.4,
    metricUnit: 'طن',
    metricLabel: 'عاد إلى الحلقة الإنتاجية',
    progress: 82,
    insightTitle: 'إعادة توجيه 18 كغ هذا الأسبوع تغلق حلقة جديدة.',
    insightBody:
      'اقتراح مبني على فائض المطابخ الفندقية ومخلفات تقليم الأعشاب المائية.',
    insightActionText: 'عرض التوصية',
    insightDetail:
      'تحويل هذه الكمية إلى وحدة التخمير الهوائي ينتج قرابة 7 كغ من السماد العضوي الغني، وهو ما يكفي لتغذية دورتين زراعيتين في وحدة غِراس 08.',
    tracks: [
      {
        id: 'upcycle',
        title: 'التصنيع الغذائي التحويلي',
        text: 'تحويل الفائض السليم لمربى ومخللات ومأكولات مجففة عالية الجودة.',
        status: 'الخطوة 01',
        icon: 'store',
        metric: '3.4 طن منتج محوّل',
        details:
          'بالتعاون مع الأسر المنتجة وجمعية نماء، تُعالج الفواكه والخضروات الناضجة التي لا تصلح للشحن الطويل لتتحول إلى عبوات مربى ومخللات تُباع عبر وَفرة.',
      },
      {
        id: 'compost',
        title: 'إنتاج السماد العضوي',
        text: 'تخمير بقايا الطعام غير الصالحة للأكل وتحويلها لسماد مغذٍ.',
        status: 'الخطوة 02',
        icon: 'leaf',
        metric: '9.8 طن سماد عضوي',
        details:
          'تخضع المخلفات العضوية للفرز المزدوج ثم التخمير الحراري المحكوم لضمان خلو السماد من الملوثات وتحويله إلى تربة غنية ومحلول تغذية نباتية.',
      },
      {
        id: 'close-loop',
        title: 'إغلاق الحلقة الإنتاجية',
        text: 'تزويد جناح غِراس بالسماد المنتج لتغذية المحاصيل الجديدة.',
        status: 'الخطوة 03',
        icon: 'layers',
        metric: '100% عودة للدورة',
        details:
          'تُقفل كل دفعة معتمدة داخل سجل الأثر، وتُوزع عبوات السماد والمغذيات العضوية على المزارع السطحية والوحدات الأسرية الشريكة دون وسطاء.',
      },
    ],
  },
};

export interface TaskItem {
  id: string;
  wing: WingId;
  title: string;
  schedule: string;
  done: boolean;
}

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 't-1',
    wing: 'grass',
    title: 'تأكيد قراءة الرطوبة في وحدة غِراس 08',
    schedule: 'تشغيل آلي',
    done: true,
  },
  {
    id: 't-2',
    wing: 'grass',
    title: 'جدولة تشخيص النباتات للأوراق الجديدة',
    schedule: 'اليوم · 14:00',
    done: false,
  },
  {
    id: 't-3',
    wing: 'grass',
    title: 'مراجعة خطة المعاينة بالواقع المعزز للسطح الغربي',
    schedule: 'قبل نهاية اليوم',
    done: false,
  },
  {
    id: 't-4',
    wing: 'recycle',
    title: 'فرز المخرجات غير الصالحة من فنادق الواحة',
    schedule: 'تشغيل صباحي',
    done: false,
  },
  {
    id: 't-5',
    wing: 'recycle',
    title: 'اعتماد دفعة السماد العضوي رقم 42',
    schedule: 'اليوم · 16:00',
    done: false,
  },
  {
    id: 't-6',
    wing: 'recycle',
    title: 'شحن 30 كغ سماد مغذٍ إلى جناح غِراس',
    schedule: 'قبل نهاية اليوم',
    done: false,
  },
];

export interface MarketProduct {
  id: number;
  name: string;
  source: string;
  category: 'منتجات طازجة' | 'وجبات جاهزة' | 'تصنيع تحويلي';
  price: number;
  originalPrice: number;
  qtyLabel: string;
  stock: number;
  kgPerUnit: number;
  expiryLabel: string;
  tone: Tone;
  image: string;
  description: string;
}

export const MARKET_PRODUCTS: MarketProduct[] = [
  {
    id: 1,
    name: 'صندوق خضروات موسمية',
    source: 'مزرعة الساحة',
    category: 'منتجات طازجة',
    price: 28,
    originalPrice: 52,
    qtyLabel: '8 صناديق متاحة',
    stock: 8,
    kgPerUnit: 4.5,
    expiryLabel: 'صالحة 5 أيام',
    tone: 'teal',
    image: ASSETS.vegBox,
    description:
      'تشكيلة مختارة من الطماطم البلدية، الخيار، الكوسة، والفجل المزروع محليًا ضمن حصاد الصباح.',
  },
  {
    id: 2,
    name: 'وجبات فندقية فائضة',
    source: 'فندق الواحة',
    category: 'وجبات جاهزة',
    price: 12,
    originalPrice: 38,
    qtyLabel: '24 وجبة متاحة',
    stock: 24,
    kgPerUnit: 0.65,
    expiryLabel: 'استلام اليوم قبل 21:00',
    tone: 'gold',
    image: ASSETS.hotelMeals,
    description:
      'وجبات ضيافة طازجة مغلفة في عبوات صديقة للبيئة تشمل الأرز بالزعفران والمشاوي والتبولة.',
  },
  {
    id: 3,
    name: 'مربى التين البلدي',
    source: 'جمعية نَماء',
    category: 'تصنيع تحويلي',
    price: 18,
    originalPrice: 32,
    qtyLabel: '16 عبوة متاحة',
    stock: 16,
    kgPerUnit: 0.4,
    expiryLabel: 'صلاحية 6 أشهر',
    tone: 'coral',
    image: ASSETS.figJam,
    description:
      'عبوات مربى طبيعية مصنّعة من فائض محصول التين الموسمي على يد أسر منتجة شريكة.',
  },
  {
    id: 4,
    name: 'أعشاب مائية طازجة',
    source: 'وحدة غِراس 08',
    category: 'منتجات طازجة',
    price: 9,
    originalPrice: 16,
    qtyLabel: '31 حزمة متاحة',
    stock: 31,
    kgPerUnit: 0.25,
    expiryLabel: 'قطف اليوم · بجذورها',
    tone: 'green',
    image: ASSETS.hydroHerbs,
    description:
      'ريحان ونعناع وكزبرة طازجة من وحدات الزراعة المائية، ملفوفة للحفاظ على نضارتها لأطول فترة.',
  },
];

export const PRODUCT_CATEGORIES = [
  'الكل',
  'منتجات طازجة',
  'وجبات جاهزة',
  'تصنيع تحويلي',
] as const;

export interface SmartRecipe {
  id: string;
  title: string;
  duration: string;
  servings: string;
  ingredients: string[];
  summary: string;
  steps: string[];
  savingsEstimate: string;
  relatedProductId: number;
}

export const CHEF_INGREDIENTS = [
  'أرز متبقٍ',
  'خضروات موسمية',
  'أعشاب طازجة',
  'عدس بني',
  'خبز بائت',
  'طماطم ناضجة',
] as const;

export const SMART_RECIPES: SmartRecipe[] = [
  {
    id: 'mjaddara',
    title: 'مجدّرة الفائض الدافئة',
    duration: '19 دقيقة',
    servings: '4 حصص',
    ingredients: ['أرز متبقٍ', 'عدس بني', 'خضروات موسمية', 'أعشاب طازجة'],
    summary:
      'حوّل بقايا الأرز والخضروات الموسمية إلى طبق عربي مشبع وغني بالبروتين النباتي.',
    steps: [
      'يُسلق العدس البني لمدة 12 دقيقة حتى يقترب من النضج.',
      'يُشوَّح البصل مع الخضروات الموسمية المقطعة حتى تكتسب لونًا ذهبيًا.',
      'يُضاف الأرز المتبقي والكمون وقليل من الماء الدافئ ويُغطى 6 دقائق.',
      'يُزيَّن بالأعشاب الطازجة المقطوعة ويُقدَّم ساخنًا.',
    ],
    savingsEstimate: 'توفير 24 ر.س · إنقاذ 0.8 كغ',
    relatedProductId: 1,
  },
  {
    id: 'fatoush-crispy',
    title: 'فتّوش الخبز المحمّص بالأعشاب',
    duration: '12 دقيقة',
    servings: '3 حصص',
    ingredients: ['خبز بائت', 'خضروات موسمية', 'أعشاب طازجة', 'طماطم ناضجة'],
    summary:
      'أعد الحياة للخبز البائت والطماطم الناضجة مع حزم النعناع والريحان المائي الطازج.',
    steps: [
      'يُقطَّع الخبز البائت ويُحمَّص في الفرن مع رشة زيت زيتون وزعتر 5 دقائق.',
      'تُفرم الخضروات الموسمية والطماطم والأعشاب الطازجة في وعاء واسع.',
      'تُخفق صلصة الليمون ودبس الرمان وتُضاف قبل التقديم مباشرة.',
    ],
    savingsEstimate: 'توفير 16 ر.س · إنقاذ 0.55 كغ',
    relatedProductId: 4,
  },
  {
    id: 'tomato-shakshuka',
    title: 'صلصة طماطم موسمية محفوظة',
    duration: '25 دقيقة',
    servings: 'عبوتان',
    ingredients: ['طماطم ناضجة', 'أعشاب طازجة', 'خضروات موسمية'],
    summary:
      'طريقة عملية لتحويل الطماطم شديدة النضج إلى صلصة عطرية جاهزة للإفطار والمعجنات.',
    steps: [
      'تُقطع الطماطم الناضجة وتُطهى على نار هادئة حتى يتبخر ثلث السائل.',
      'يُضاف الثوم والأعشاب الطازجة ورشة ملح بحري وزيت زيتون.',
      'تُعبأ في برطمان زجاجي معقم وتحفظ في الثلاجة حتى 10 أيام.',
    ],
    savingsEstimate: 'توفير 21 ر.س · إنقاذ 1.1 كغ',
    relatedProductId: 1,
  },
];

export type PartnerStatus = 'متصل' | 'متابعة' | 'تجهيز';

export interface PartnerItem {
  id: string;
  name: string;
  role: string;
  wing: string;
  status: PartnerStatus;
  score: number;
  icon: IconKey;
  tone: Tone;
  monthlyImpactTons: number;
  city: string;
  summary: string;
}

export const INITIAL_PARTNERS: PartnerItem[] = [
  {
    id: 'p-1',
    name: 'فنادق الواحة',
    role: 'ضيافة B2B',
    wing: 'وَفرة / تَدوير',
    status: 'متصل',
    score: 92,
    icon: 'building',
    tone: 'green',
    monthlyImpactTons: 2.1,
    city: 'الرياض',
    summary:
      'يشارك 4 مطابخ مركزية في التنبؤ بالطلب اليومي وتحويل وجبات الفائض النظيف إلى سوق وَفرة قبل نهاية اليوم.',
  },
  {
    id: 'p-2',
    name: 'جمعية نماء',
    role: 'تمكين الأسر',
    wing: 'وَفرة / تَدوير',
    status: 'متصل',
    score: 87,
    icon: 'users',
    tone: 'gold',
    monthlyImpactTons: 1.4,
    city: 'جدة',
    summary:
      'تتولى استلام الفائض الموسمي وتوزيع السلال الغذائية على الأسر المستفيدة، بالإضافة إلى تصنيع مربى التين والمخللات.',
  },
  {
    id: 'p-3',
    name: 'مزرعة الساحة',
    role: 'إنتاج حضري',
    wing: 'غِراس',
    status: 'متابعة',
    score: 78,
    icon: 'leaf',
    tone: 'teal',
    monthlyImpactTons: 1.8,
    city: 'الدمام',
    summary:
      'تستضيف 18 برجًا للزراعة المائية وتستقبل دفعات السماد العضوي السائل المنتجة في جناح تَدوير.',
  },
  {
    id: 'p-4',
    name: 'سلسلة خير ماركت',
    role: 'تجزئة وفائض',
    wing: 'وَفرة',
    status: 'تجهيز',
    score: 64,
    icon: 'store',
    tone: 'coral',
    monthlyImpactTons: 0.9,
    city: 'المدينة المنورة',
    summary:
      'جارٍ ربط نقاط البيع في 6 فروع لتفعيل تنبيهات خصومات المنتجات قريبة الصلاحية تلقائيًا.',
  },
];

export interface ImpactPoint {
  label: string;
  value: number;
  tons: number;
  quarter: 'Q1' | 'Q2';
  highlight: string;
}

export const IMPACT_SERIES: ImpactPoint[] = [
  { label: 'يناير', value: 46, tons: 1.4, quarter: 'Q1', highlight: 'إطلاق أول 8 وحدات غِراس سطحية' },
  { label: 'فبراير', value: 58, tons: 1.8, quarter: 'Q1', highlight: 'انضمام فنادق الواحة لسوق وَفرة' },
  { label: 'مارس', value: 52, tons: 1.6, quarter: 'Q1', highlight: 'بدء تشغيل أول خط تصنيع تحويلي' },
  { label: 'أبريل', value: 74, tons: 2.3, quarter: 'Q2', highlight: 'توسع شبكة الأسر المنتجة في نماء' },
  { label: 'مايو', value: 68, tons: 2.1, quarter: 'Q2', highlight: 'توريد السماد العضوي لدورة الصيف' },
  { label: 'يونيو', value: 88, tons: 3.6, quarter: 'Q2', highlight: 'أعلى معدل إنقاذ فائض شهري' },
];

export interface SdgItem {
  number: string;
  title: string;
  short: string;
  category: string;
  detail: string;
  accent: string;
  bgSoft: string;
}

export const SDG_ITEMS: SdgItem[] = [
  {
    number: '02',
    title: 'القضاء على الجوع',
    short: 'توجيه الفائض الصالح للأكل للأسر المستفيدة',
    category: 'الأثر الاجتماعي',
    detail:
      'يساهم جناح وَفرة في إعادة توجيه الوجبات الفندقية وسلال الخضروات الموسمية بشفافية تامة نحو الجمعيات والأسر الأشد احتياجًا قبل انتهاء صلاحيتها.',
    accent: '#b47c14',
    bgSoft: '#fdf4e1',
  },
  {
    number: '12',
    title: 'الاستهلاك والإنتاج المسؤولان',
    short: 'خفض الفقد عبر التدوير وإعادة التوجيه',
    category: 'الأثر التشغيلي',
    detail:
      'من خلال ربط بيانات الإنتاج بالاستهلاك الفعلي وتصنيع الفائض إلى منتجات ذات قيمة مضافة، تخفض دِيم الفقد الغذائي بمستهدف يصل إلى 50%.',
    accent: '#9f4f1c',
    bgSoft: '#fcefe7',
  },
  {
    number: '13',
    title: 'العمل المناخي',
    short: 'تقليل الانبعاثات الكربونية والميثان',
    category: 'الأثر البيئي',
    detail:
      'تحويل المخلفات العضوية إلى سماد مغذٍ بدلاً من طمرها في المدافن يحد من انبعاثات غاز الميثان ويخفض البصمة الكربونية لسلسلة الغذاء.',
    accent: '#064e3b',
    bgSoft: '#e2f5f2',
  },
];

export interface ActivityItem {
  id: string;
  wing: PageId;
  icon: IconKey;
  tone: Tone;
  title: string;
  meta: string;
  value: string;
}

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    wing: 'grass',
    icon: 'water',
    tone: 'teal',
    title: 'وحدة غِراس 08 خفّضت استهلاك المياه',
    meta: 'منذ 22 دقيقة · غِراس',
    value: '–18 لتر',
  },
  {
    id: 'act-2',
    wing: 'wafra',
    icon: 'basket',
    tone: 'gold',
    title: 'إنقاذ 24 وجبة من فندق الواحة',
    meta: 'منذ 48 دقيقة · وَفرة',
    value: '+24 وجبة',
  },
  {
    id: 'act-3',
    wing: 'recycle',
    icon: 'recycle',
    tone: 'coral',
    title: 'اعتماد دفعة سماد عضوي رقم 41',
    meta: 'اليوم · 09:15 · تَدوير',
    value: '+42 كغ',
  },
  {
    id: 'act-4',
    wing: 'partners',
    icon: 'users',
    tone: 'green',
    title: 'تحديث جاهزية سلسلة خير ماركت',
    meta: 'أمس · 17:40 · الشركاء',
    value: '64%',
  },
];

export interface NotificationItem {
  id: string;
  title: string;
  meta: string;
  read: boolean;
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    title: 'دفعة جديدة من وجبات فندق الواحة متاحة في وَفرة',
    meta: 'منذ 12 دقيقة',
    read: false,
  },
  {
    id: 'n-2',
    title: 'قراءات الرطوبة في وحدة غِراس 08 ضمن النطاق المثالي',
    meta: 'منذ 38 دقيقة',
    read: false,
  },
  {
    id: 'n-3',
    title: 'دفعة السماد العضوي جاهزة للنقل إلى المزارع السطحية',
    meta: 'اليوم · 09:15',
    read: false,
  },
];

export function formatNumber(value: number, fractionDigits = 0): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}
