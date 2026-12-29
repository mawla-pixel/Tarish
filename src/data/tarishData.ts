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

export const MEDIA_ASSETS = {
  heroFleet: '/src/assets/images/hero_uae_fleet_1798537660132.jpg',
  interiorComfort: '/src/assets/images/carlift_interior_comfort_1798537660506.jpg',
  deliveryVan: '/src/assets/images/express_delivery_van_1798537660496.jpg',
  highwaySunset: '/src/assets/images/emirates_highway_sunset_1798537661266.jpg',
  documentHandoff: '/src/assets/images/courier_document_handoff_1798537661961.jpg',
  airportTransfer: '/src/assets/images/airport_transfer_dusk_1798537662467.jpg',
  heroVideo: '/assets/hero-bg.mp4',
  heroVideoPoster: '/assets/hero-poster.jpg',
} as const;

export type ServiceCategory = 'all' | 'carlift' | 'delivery';
export type BookingServiceType = 'carlift' | 'delivery';
export type TripFrequency = 'monthly' | 'daily' | 'onetime' | 'express_same_day';

export interface MediaGalleryItem {
  id: string;
  src: string;
  category: BookingServiceType;
  title: string;
  caption: string;
  locationLabel: string;
  alt: string;
}

export const MEDIA_GALLERY_ITEMS: MediaGalleryItem[] = [
  {
    id: 'fleet-highway',
    src: MEDIA_ASSETS.heroFleet,
    category: 'carlift',
    title: 'رحلات يومية مريحة على طرق الإمارات',
    caption: 'أسطول حديث ومجهز لرحلات التوصيل اليومية والشهرية للموظفين والعائلات بانطلاق منضبط.',
    locationLabel: 'دبي · الشارقة · عجمان',
    alt: 'سيارة توصيل حديثة باللون الأسود تسير على طريق سريع في دبي وقت الغروب',
  },
  {
    id: 'interior-comfort',
    src: MEDIA_ASSETS.interiorComfort,
    category: 'carlift',
    title: 'مقصورة رحبة ومكيفة لراحة يومية',
    caption: 'مقاعد جلدية نظيفة ومساحات جلوس مريحة مع تكييف كامل للرحلات الصباحية والمسائية.',
    locationLabel: 'مواصفات المركبات',
    alt: 'مقصورة داخلية نظيفة وواسعة لمركبة توصيل بمقاعد جلدية داكنة وإطلالة مشمسة',
  },
  {
    id: 'express-delivery',
    src: MEDIA_ASSETS.deliveryVan,
    category: 'delivery',
    title: 'توصيل الطلبات والطرود من الباب للباب',
    caption: 'استلام وتسليم منظم للطلبات المنزلية والتجارية بعناية تامة في جميع الأحياء السكنية.',
    locationLabel: 'جميع الإمارات السبع',
    alt: 'مندوب توصيل يحمل طرداً مغلفاً بعناية أمام مدخل فيلا سكنية في الإمارات بجانب سيارة التوصيل',
  },
  {
    id: 'airport-transfer',
    src: MEDIA_ASSETS.airportTransfer,
    category: 'carlift',
    title: 'نقل خاص إلى المطارات وبين الإمارات',
    caption: 'توصيل فوري ومنضبط بالوقت إلى مطارات الدولة ورحلات خاصة على مدار الساعة.',
    locationLabel: 'أبوظبي · دبي · الشارقة',
    alt: 'مركبة نقل ركاب سوداء فاخرة تنتظر أمام صالة الوصول بأحد مطارات الإمارات مساءً',
  },
  {
    id: 'document-handoff',
    src: MEDIA_ASSETS.documentHandoff,
    category: 'delivery',
    title: 'تسليم سريع وآمن للمستندات الرسمية',
    caption: 'خدمة توصيل مباشرة للأوراق والعقود والأغراض العاجلة يد بيد للشركات والأفراد.',
    locationLabel: 'الأعمال والمكاتب',
    alt: 'مندوب توصيل يسلم مظروفاً ومستنداً مغلفاً لعميلة داخل بهو برج أعمال حديث في دبي',
  },
  {
    id: 'inter-emirate-highway',
    src: MEDIA_ASSETS.highwaySunset,
    category: 'delivery',
    title: 'شبكة ربط متواصلة بين السبع إمارات',
    caption: 'تغطية يومية للطرق السريعة التي تربط أبوظبي بدبي والإمارات الشمالية والساحل الشرقي.',
    locationLabel: 'أبوظبي ← الفجيرة',
    alt: 'منظر جوي للطريق السريع الذي يربط بين أبوظبي ودبي وسط الكثبان الرملية وقت الغروب',
  },
];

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
    summary: 'رحلات توصيل يومية منتظمة إلى جميع مناطق العمل والأحياء السكنية، مع توصيل سريع للطرود والطلبات داخل الإمارة وخارجها.',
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
    summary: 'خطوط توصيل مريحة للموظفين وطلاب الجامعات باتجاه دبي وعجمان وأبوظبي، إلى جانب خدمة التوصيل الفوري من الباب للباب.',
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
    summary: 'خدمة توصيل يومية ومريحة تربط أبوظبي والعين بدبي والشارقة وعجمان والإمارات الشمالية، إضافة إلى توصيل الطرود الرسمية.',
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
    summary: 'رحلات توصيل مجدولة للدوام اليومي والدراسة من أم القيوين إلى عجمان والشارقة ودبي، وخدمة توصيل طرود مرنة.',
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
    summary: 'خدمات توصيل شاملة وسريعة تربط الفجيرة وخورفكان وكلباء بدبي والشارقة وأبوظبي مع التزام دقيق بمواعيد الانطلاق والوصول.',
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
  imageSrc: string;
  imageAlt: string;
  whatsappPrompt: string;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'carlift-monthly',
    number: '01',
    category: 'carlift',
    title: 'توصيل شهري للموظفين والدوام اليومي',
    summary: 'اشتراك شهري مريح ومنتظم ذهاباً وإياباً بين منزلك ومقر عملك في دبي أو الشارقة أو عجمان أو أبوظبي أو أي إمارة أخرى.',
    details: 'مواعيد ثابتة · مركبات مكيفة ومريحة · التزام بالوقت',
    availability: 'جميع الإمارات السبع',
    imageSrc: MEDIA_ASSETS.interiorComfort,
    imageAlt: 'مقصورة داخلية مريحة لسيارة توصيل مخصصة لنقل الموظفين يومياً',
    whatsappPrompt: 'السلام عليكم، أرغب بالاستفسار عن اشتراك التوصيل الشهري للموظفين.',
  },
  {
    id: 'carlift-students',
    number: '02',
    category: 'carlift',
    title: 'توصيل الجامعات والمدارس والمشاوير الخاصة',
    summary: 'توصيل آمن وموثوق للطلبة والمشوار الخاص اليومي أو الأسبوعي حسب جدولك ومواعيد المحاضرات.',
    details: 'رحلات مرنة · سائقون ملتزمون · تغطية شاملة',
    availability: 'صباحاً ومساءً',
    imageSrc: MEDIA_ASSETS.heroFleet,
    imageAlt: 'مركبة حديثة لخدمة توصيل طلبة الجامعات والرحلات اليومية في الإمارات',
    whatsappPrompt: 'السلام عليكم، أحتاج خدمة توصيل للجامعة أو لمشوار خاص.',
  },
  {
    id: 'carlift-interemirate',
    number: '03',
    category: 'carlift',
    title: 'توصيل يومي بين الإمارات والمطارات',
    summary: 'نقل مباشر بين جميع إمارات الدولة بما فيها أبوظبي، دبي، الشارقة، عجمان، أم القيوين، رأس الخيمة، والفجيرة.',
    details: 'من الباب للباب · حجز سريع عبر واتساب · رحلات فردية أو مشتركة',
    availability: 'خدمة مرنة طوال الأسبوع',
    imageSrc: MEDIA_ASSETS.airportTransfer,
    imageAlt: 'مركبة توصيل خاصة سوداء عند مدخل مطار في الإمارات وقت المساء',
    whatsappPrompt: 'السلام عليكم، أود حجز رحلة توصيل بين الإمارات أو إلى المطار.',
  },
  {
    id: 'delivery-express',
    number: '04',
    category: 'delivery',
    title: 'توصيل الطلبات والطرود السريعة',
    summary: 'استلام مباشر من موقعك وتسليم سريع وآمن للطرود والأغراض الشخصية والمشتريات في جميع أنحاء الإمارات.',
    details: 'توصيل في نفس اليوم · متابعة مباشرة عبر واتساب',
    availability: 'داخل الإمارة وبين الإمارات',
    imageSrc: MEDIA_ASSETS.deliveryVan,
    imageAlt: 'سيارة توصيل حديثة ومندوب يسلم طرداً أمام منزل في الإمارات',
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
    imageSrc: MEDIA_ASSETS.highwaySunset,
    imageAlt: 'طريق سريع يربط مدن الإمارات لتسليم طلبات المتاجر في جميع الإمارات',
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
    imageSrc: MEDIA_ASSETS.documentHandoff,
    imageAlt: 'تسليم سريع وآمن لمستندات رسمية داخل برج أعمال في دبي',
    whatsappPrompt: 'السلام عليكم، لدي مستندات أو غرض عاجل أرغب بتوصيله فوراً.',
  },
];

export const KEY_HIGHLIGHTS = [
  { label: 'نطاق التغطية', value: 'جميع الإمارات السبع' },
  { label: 'أنواع الخدمة', value: 'توصيل ركاب وطلبات' },
  { label: 'الحجز المباشر', value: '0501601068' },
  { label: 'خيارات الاشتراك', value: 'يومي · شهري · عند الطلب' },
] as const;

export const TRIP_FREQUENCY_LABELS: Record<TripFrequency, string> = {
  monthly: 'اشتراك شهري (ذهاب وإياب)',
  daily: 'رحلة يومية منتظمة',
  onetime: 'مشوار واحد أو توصيلة فردية',
  express_same_day: 'توصيل سريع في نفس اليوم',
};
