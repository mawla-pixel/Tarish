export const COMPANY_INFO = {
  nameAr: 'الطارش إكسبرس',
  nameEn: 'Tarish Express',
  logoPath: '/assets/aistudio/tarish_express_logo_a637b0f1.jpg',
  whatsappDisplay: '0501601068',
  whatsappInternational: '+971501601068',
  whatsappUrl: 'https://wa.me/+971501601068',
  mapsUrl: 'https://maps.app.goo.gl/MKjTE8okwvAmdpTX9?g_st=awb',
  instagramUrl: 'https://www.instagram.com/altarishexpress/',
  instagramHandle: '@altarishexpress',
} as const;

export type ServiceCategory = 'all' | 'carlift' | 'delivery';
export type BookingServiceType = 'carlift' | 'delivery';
export type TripFrequency = 'monthly' | 'daily' | 'onetime' | 'express_same_day';

export interface EmirateInfo {
  id: string;
  nameAr: string;
  regionLabel: string;
  summary: string;
  carliftCorridors: string[];
  deliveryScope: string;
  popularPickupAreas: string[];
  mapX: number;
  mapY: number;
}

export const UAE_EMIRATES: EmirateInfo[] = [
  {
    id: 'dubai',
    nameAr: 'دبي',
    regionLabel: 'مركز رئيسي للرحلات والتوصيل',
    summary: 'رحلات كارليفت يومية منتظمة إلى جميع مناطق العمل والأحياء السكنية، مع توصيل سريع للطرود والطلبات داخل الإمارة وخارجها.',
    carliftCorridors: ['دبي ⇄ الشارقة', 'دبي ⇄ عجمان', 'دبي ⇄ أبوظبي', 'دبي ⇄ العين وباقي الإمارات'],
    deliveryScope: 'استلام وتوصيل في نفس اليوم للمستندات، طلبات المتاجر، والطرود الشخصية.',
    popularPickupAreas: ['الخليج التجاري', 'ديرة وبر دبي', 'البرشاء ومارينا', 'القصيص والنهضة'],
    mapX: 430,
    mapY: 225,
  },
  {
    id: 'sharjah',
    nameAr: 'الشارقة',
    regionLabel: 'تغطية يومية للموظفين والطلبة',
    summary: 'خطوط كارليفت مريحة للموظفين وطلاب الجامعات باتجاه دبي وعجمان وأبوظبي، إلى جانب خدمة توصيل فوري من الباب للباب.',
    carliftCorridors: ['الشارقة ⇄ دبي', 'الشارقة ⇄ عجمان', 'الشارقة ⇄ أم القيوين ورأس الخيمة', 'الشارقة ⇄ أبوظبي'],
    deliveryScope: 'توصيل يومي للمشاريع المنزلية، المتاجر الإلكترونية، والأغراض العاجلة.',
    popularPickupAreas: ['المجاز والخان', 'النهدة والتعاون', 'مويالح والمدينة الجامعية', 'القاسمية والرولة'],
    mapX: 472,
    mapY: 185,
  },
  {
    id: 'ajman',
    nameAr: 'عجمان',
    regionLabel: 'انطلاق صباحي ومسائي مستمر',
    summary: 'نقل مشترك أو خاص يومي وشهري من جميع مناطق عجمان إلى دبي والشارقة وباقي الإمارات، مع خدمة مندوب توصيل سريع.',
    carliftCorridors: ['عجمان ⇄ دبي', 'عجمان ⇄ الشارقة', 'عجمان ⇄ أم القيوين', 'عجمان ⇄ أبوظبي'],
    deliveryScope: 'استلام سريع من المنزل أو المحل وتسليم موثوق لجميع الإمارات السبع.',
    popularPickupAreas: ['النعيمية والراشدية', 'الجرف والمويهات', 'الروضة والحميدية', 'كورنيش عجمان'],
    mapX: 492,
    mapY: 152,
  },
  {
    id: 'abudhabi',
    nameAr: 'أبوظبي',
    regionLabel: 'خطوط بين الإمارات والعاصمة',
    summary: 'خدمة كارليفت يومية ومريحة تربط أبوظبي والعين بدبي والشارقة وعجمان والإمارات الشمالية، إضافة لتوصيل الطرود الرسمية.',
    carliftCorridors: ['أبوظبي ⇄ دبي', 'أبوظبي ⇄ الشارقة وعجمان', 'أبوظبي ⇄ العين', 'أبوظبي ⇄ رأس الخيمة والفجيرة'],
    deliveryScope: 'نقل وتسليم الوثائق والمشتريات والطرود الكبيرة والصغيرة بأمان.',
    popularPickupAreas: ['وسط المدينة والخالدية', 'مصفح ومدينة محمد بن زايد', 'مدينة خليفة والريف', 'جزيرة ياس والريم'],
    mapX: 250,
    mapY: 310,
  },
  {
    id: 'uaq',
    nameAr: 'أم القيوين',
    regionLabel: 'ربط مباشر مع الإمارات المجاورة',
    summary: 'رحلات كارليفت مجدولة للدوام اليومي والدراسة من أم القيوين إلى عجمان والشارقة ودبي، وخدمة توصيل طرود مرنة.',
    carliftCorridors: ['أم القيوين ⇄ عجمان', 'أم القيوين ⇄ الشارقة', 'أم القيوين ⇄ دبي', 'أم القيوين ⇄ رأس الخيمة'],
    deliveryScope: 'توصيل طلبات الأفراد والمتاجر خلال نفس اليوم أو اليوم التالي.',
    popularPickupAreas: ['السلمة', 'الراشدية', 'مدينة أم القيوين الجديدة', 'منطقة الميناء'],
    mapX: 525,
    mapY: 120,
  },
  {
    id: 'rak',
    nameAr: 'رأس الخيمة',
    regionLabel: 'تغطية شاملة لشمال الإمارات',
    summary: 'رحلات يومية وأسبوعية للموظفين والعائلات بين رأس الخيمة ودبي والشارقة وأبوظبي، مع شحن وتوصيل سريع للطرود.',
    carliftCorridors: ['رأس الخيمة ⇄ دبي', 'رأس الخيمة ⇄ الشارقة وعجمان', 'رأس الخيمة ⇄ الفجيرة', 'رأس الخيمة ⇄ أبوظبي'],
    deliveryScope: 'استلام مباشر من جميع المناطق وتوصيل منظم إلى كافة إمارات الدولة.',
    popularPickupAreas: ['النخيل والظيت', 'الحمرا وميناء العرب', 'خزام والمعمورة', 'الرمس وشعم'],
    mapX: 575,
    mapY: 82,
  },
  {
    id: 'fujairah',
    nameAr: 'الفجيرة',
    regionLabel: 'خدمة الساحل الشرقي وكافة الإمارات',
    summary: 'كارليفت وتوصيل سريع يربط الفجيرة وخورفكان وكلباء بدبي والشارقة وأبوظبي مع التزام دقيق بمواعيد الانطلاق والوصول.',
    carliftCorridors: ['الفجيرة ⇄ دبي', 'الفجيرة ⇄ الشارقة', 'الفجيرة ⇄ رأس الخيمة', 'الفجيرة ⇄ أبوظبي'],
    deliveryScope: 'توصيل المستندات والطلبات التجارية والشخصية بين الساحل الشرقي وباقي الإمارات.',
    popularPickupAreas: ['وسط الفجيرة ومريشيد', 'الفصيل وسكمكم', 'دبا الفجيرة', 'كلباء وخورفكان'],
    mapX: 608,
    mapY: 195,
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  category: BookingServiceType;
  title: string;
  summary: string;
  details: string;
  availability: string;
  whatsappPrompt: string;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'carlift-monthly',
    number: '01',
    category: 'carlift',
    title: 'كارليفت شهري للموظفين والدوام اليومي',
    summary: 'اشتراك شهري مريح ومنتظم ذهاباً وإياباً بين منزلك ومقر عملك في دبي أو الشارقة أو عجمان أو أبوظبي أو أي إمارة أخرى.',
    details: 'مواعيد ثابتة · مركبات مكيفة ومريحة · التزام بالوقت',
    availability: 'جميع الإمارات السبع',
    whatsappPrompt: 'السلام عليكم، أرغب بالاستفسار عن اشتراك كارليفت شهري للموظفين.',
  },
  {
    id: 'carlift-students',
    number: '02',
    category: 'carlift',
    title: 'كارليفت الجامعات والمدارس والرحلات الخاصة',
    summary: 'توصيل آمن وموثوق للطلبة والمشوار الخاص اليومي أو الأسبوعي حسب جدولك ومواعيد المحاضرات.',
    details: 'رحلات مرنة · سائقون ملتزمون · تغطية شاملة',
    availability: 'صباحاً ومساءً',
    whatsappPrompt: 'السلام عليكم، أحتاج خدمة كارليفت للجامعة أو مشوار خاص.',
  },
  {
    id: 'carlift-interemirate',
    number: '03',
    category: 'carlift',
    title: 'تنقل يومي بين الإمارات والمطارات',
    summary: 'نقل مباشر بين جميع إمارات الدولة بما فيها أبوظبي، دبي، الشارقة، عجمان، أم القيوين، رأس الخيمة، والفجيرة.',
    details: 'من الباب للباب · حجز سريع عبر واتساب · رحلات فردية أو مشتركة',
    availability: 'خدمة مرنة طوال الأسبوع',
    whatsappPrompt: 'السلام عليكم، أود حجز رحلة كارليفت بين الإمارات أو إلى المطار.',
  },
  {
    id: 'delivery-express',
    number: '04',
    category: 'delivery',
    title: 'توصيل الطلبات والطرود السريعة',
    summary: 'استلام مباشر من موقعك وتسليم سريع وآمن للطرود والأغراض الشخصية والمشتريات في جميع أنحاء الإمارات.',
    details: 'توصيل في نفس اليوم · متابعة مباشرة عبر واتساب',
    availability: 'داخل الإمارة وبين الإمارات',
    whatsappPrompt: 'السلام عليكم، أريد حجز مندوب لتوصيل طلب أو طرد سريع.',
  },
  {
    id: 'delivery-business',
    number: '05',
    category: 'delivery',
    title: 'توصيل المتاجر الإلكترونية والمشاريع المنزلية',
    summary: 'حلول توصيل يومية للمتاجر وأصحاب المشاريع لتسليم طلبات عملائكم في كافة الإمارات السبع بسرعة ومصداقية.',
    details: 'جدولة يومية · مرونة في عدد الشحنات · تغطية شاملة',
    availability: 'دعم مستمر للأعمال',
    whatsappPrompt: 'السلام عليكم، لدي متجر وأرغب بالتعاون معكم لتوصيل الطلبات.',
  },
  {
    id: 'delivery-documents',
    number: '06',
    category: 'delivery',
    title: 'نقل المستندات والأغراض العاجلة',
    summary: 'خدمة توصيل مباشر للأوراق الرسمية، العقود، المفاتيح، والطرود المستعجلة بعناية تامة وتسليم فوري.',
    details: 'أولوية قصوى · تسليم يد بيد · سرعة استجابة',
    availability: 'خدمة عاجلة عند الطلب',
    whatsappPrompt: 'السلام عليكم، لدي مستندات أو غرض عاجل أرغب بتوصيله فوراً.',
  },
];

export const KEY_HIGHLIGHTS = [
  { label: 'نطاق التغطية', value: 'جميع الإمارات السبع' },
  { label: 'أنواع الخدمة', value: 'كارليفت وتوصيل سريع' },
  { label: 'الحجز المباشر', value: '0501601068' },
  { label: 'خيارات الاشتراك', value: 'يومي · شهري · عند الطلب' },
] as const;

export const TRIP_FREQUENCY_LABELS: Record<TripFrequency, string> = {
  monthly: 'اشتراك شهري (ذهاب وإياب)',
  daily: 'رحلة يومية منتظمة',
  onetime: 'مشوار واحد أو توصيلة فردية',
  express_same_day: 'توصيل سريع في نفس اليوم',
};
