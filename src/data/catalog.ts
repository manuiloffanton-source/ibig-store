import { assetUrl } from '../lib/assets'

export type CategoryId = 'all' | 'iphone' | 'macbook' | 'dyson' | 'watch' | 'gaming'

export interface ProductColor {
  id: string
  name: string
  hex: string
  ringHex?: string
  image: string
  imageFilter?: string
}

export interface ProductConfigOption {
  id: string
  label: string
  sublabel?: string
  cashDelta: number
  regularDelta: number
}

export interface ProductSimOption {
  id: 'sim-esim' | 'esim-only'
  label: string
  note: string
  cashDelta: number
  regularDelta: number
}

export interface StoreStock {
  storeId: 'galaxy' | 'forum'
  storeName: string
  addressShort: string
  inStock: boolean
  pickupNote: string
}

export interface Product {
  id: string
  slug: string
  name: string
  shortName: string
  tagline: string
  category: Exclude<CategoryId, 'all'>
  categoryLabel: string
  brand: string
  badge?: {
    text: string
    tone: 'violet' | 'graphite' | 'cyan' | 'emerald'
  }
  cashPrice: number
  regularPrice: number
  discountPercent?: number
  featuredInHero?: boolean
  heroEyebrow?: string
  heroPitch?: string
  heroGlow?: string
  rating: number
  reviewCount: number
  warrantyMonths: number
  isIosNoRuStore?: boolean
  colors: ProductColor[]
  configs: ProductConfigOption[]
  simOptions?: ProductSimOption[]
  stock: StoreStock[]
  highlights: string[]
  specs: { label: string; value: string }[]
  description: string
}

export interface AddonService {
  id: string
  name: string
  shortDesc: string
  price: number
  duration: string
  tag: string
  popular?: boolean
}

export interface FinboxTerm {
  months: number
  ratePercent: number
  badge?: string
}

export interface TradeInModel {
  id: string
  name: string
  category: 'iPhone' | 'MacBook' | 'iPad' | 'Watch'
  baseValue: number
  storages: { label: string; multiplier: number }[]
}

export interface StoreLocation {
  id: 'galaxy' | 'forum'
  name: string
  mall: string
  address: string
  floor: string
  landmark: string
  hours: string
  openHour: number
  closeHour: number
  rating2gis: string
  ratingsCount2gis: string
  phone: string
  features: string[]
  yandexMapsUrl: string
  twogisUrl: string
}

export interface CustomerReview {
  id: string
  author: string
  date: string
  rating: number
  branch: string
  tag: string
  text: string
}

export interface StoryHighlight {
  id: string
  label: string
  badge: string
  title: string
  description: string
  ctaLabel: string
  ctaTo: string
  image: string
  accentFrom: string
  accentTo: string
}

export const CATEGORIES: { id: CategoryId; label: string; count: number }[] = [
  { id: 'all', label: 'Все хиты', count: 6 },
  { id: 'iphone', label: 'iPhone', count: 1 },
  { id: 'macbook', label: 'MacBook', count: 1 },
  { id: 'watch', label: 'Watch', count: 1 },
  { id: 'dyson', label: 'Dyson', count: 1 },
  { id: 'gaming', label: 'Консоли', count: 2 },
]

export const FINBOX_TERMS: FinboxTerm[] = [
  { months: 4, ratePercent: 7.5, badge: 'Минимум переплаты' },
  { months: 6, ratePercent: 10 },
  { months: 10, ratePercent: 17 },
  { months: 12, ratePercent: 20, badge: 'Выбирают чаще' },
  { months: 18, ratePercent: 30 },
  { months: 24, ratePercent: 35 },
]

export const STORY_HIGHLIGHTS: StoryHighlight[] = [
  {
    id: 'new-drop',
    label: 'Новинки',
    badge: 'В наличии сегодня',
    title: 'iPhone 18 Pro Max уже в GALAXY и FORUM',
    description:
      'Запечатанные устройства с проверкой серийного номера до оплаты. Акционная цена за наличный расчёт — выгода до 22 000 ₽.',
    ctaLabel: 'Выбрать цвет и память',
    ctaTo: '/product/iphone-18-pro-max',
    image: assetUrl('images/iphone-glacier.jpg'),
    accentFrom: '#38BDF8',
    accentTo: '#632BF0',
  },
  {
    id: 'tradein',
    label: 'Trade-in',
    badge: 'Сколько доплатить?',
    title: 'Обмен за 5 минут + бонус до 10 000 ₽',
    description:
      'Сдавайте ваш iPhone 15 / 16 / 17 Pro или MacBook в счёт нового. Мгновенный расчёт доплаты и безопасный перенос всех данных на месте.',
    ctaLabel: 'Открыть калькулятор',
    ctaTo: '/trade-in',
    image: assetUrl('images/iphone-burgundy.jpg'),
    accentFrom: '#632BF0',
    accentTo: '#EC4899',
  },
  {
    id: 'reviews-2gis',
    label: '5.0 в 2ГИС',
    badge: '1 285 оценок · Улан-Удэ',
    title: 'Главный по Яблокам с 2012 года',
    description:
      'Более 980 живых отзывов в 2ГИС и 29 000 подписчиков в @ibigstore.ru. Клиенты возвращаются к нам за честными ценами и тёплым сервисом.',
    ctaLabel: 'Посмотреть магазины',
    ctaTo: '/stores',
    image: assetUrl('images/boutique-interior.jpg'),
    accentFrom: '#4640E8',
    accentTo: '#38BDF8',
  },
  {
    id: 'banks-ios',
    label: 'Банки iOS',
    badge: 'За 15 минут в магазине',
    title: 'Установим банковские приложения на iPhone',
    description:
      'Восстановим привычные банки, перенесём фото и чаты со старого устройства и бережно наклеим защитное стекло без единой пылинки.',
    ctaLabel: 'Все услуги сервиса',
    ctaTo: '/service',
    image: assetUrl('images/watch-ultra-4.jpg'),
    accentFrom: '#16A34A',
    accentTo: '#38BDF8',
  },
  {
    id: 'uds',
    label: 'UDS +2000',
    badge: 'Кэшбэк до 30%',
    title: '2 000 бонусов за покупку от 5 000 ₽',
    description:
      'Оплачивайте бонусами UDS до 30% стоимости чехлов, зарядок, аксессуаров и следующих покупок в обоих филиалах iBig Store.',
    ctaLabel: 'Условия UDS и FINBOX',
    ctaTo: '/credit',
    image: assetUrl('images/dyson-airstrait.jpg'),
    accentFrom: '#10B981',
    accentTo: '#632BF0',
  },
  {
    id: 'forum',
    label: 'ТРЦ FORUM',
    badge: 'Открыт до 22:00',
    title: 'Успейте зайти вечером в ТРЦ FORUM',
    description:
      'Ул. Ленина, 39, 3 этаж (напротив «Углей»). Работаем каждый день до 22:00 — можно примерить Watch, сравнить Dyson и забрать заказ после работы.',
    ctaLabel: 'Маршрут в 2ГИС',
    ctaTo: '/stores',
    image: assetUrl('images/macbook-pro-m5.jpg'),
    accentFrom: '#38BDF8',
    accentTo: '#4640E8',
  },
]

export const REAL_2GIS_REVIEWS: CustomerReview[] = [
  {
    id: 'r1',
    author: 'Доржи Доржеев',
    date: 'Ноябрь 2026',
    rating: 5,
    branch: 'КТК GALAXY',
    tag: 'Оригинал и скорость',
    text: 'Привезли на следующий день, хотя в других местах ждать неделю. Телефон абсолютно новый, запечатанный, проверили при мне. Цены адекватные, есть рассрочка. Теперь только в iBig!',
  },
  {
    id: 'r2',
    author: 'Анна Пестерева',
    date: 'Ноябрь 2026',
    rating: 5,
    branch: 'КТК GALAXY',
    tag: 'Банки и настройка',
    text: 'Сгрузились все приложения, Максим всё восстановил оперативно! Очень выручили, спасибо большое за такой сервис и внимательное отношение.',
  },
  {
    id: 'r3',
    author: 'Гэрэлма А.',
    date: 'Август 2026',
    rating: 5,
    branch: 'КТК GALAXY',
    tag: 'Бонусы UDS',
    text: 'Покупала MacBook — в UDS начислили бонусы 1 900 ₽. Воспользовалась скидкой и взяла оригинальную зарядку за 3 494 ₽ вместо 5 000 ₽. Приятно возвращаться!',
  },
  {
    id: 'r4',
    author: 'FrogalL',
    date: 'Ноябрь 2026',
    rating: 5,
    branch: 'ТРЦ FORUM',
    tag: 'Уютный магазин',
    text: 'Приятно, красиво, уютно и добротно. Ребята добрые, спокойно и без навязывания консультируют — действительно знают о технике Apple всё.',
  },
  {
    id: 'r5',
    author: 'Nadya Shi',
    date: 'Отзыв в 2ГИС',
    rating: 5,
    branch: 'КТК GALAXY',
    tag: '100% оригинал',
    text: 'Отличный коллектив! Большие специалисты в своём деле — за новой яблочной техникой только сюда, 100% оригинальная продукция, проверено не раз.',
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'iphone-18-pro-max',
    slug: 'iphone-18-pro-max',
    name: 'iPhone 18 Pro Max',
    shortName: 'iPhone 18 Pro Max',
    tagline: 'Титановый корпус · Камера Pro 48 МП · Чип A20 Pro',
    category: 'iphone',
    categoryLabel: 'iPhone',
    brand: 'Apple',
    badge: { text: 'Новинка', tone: 'violet' },
    cashPrice: 147995,
    regularPrice: 169995,
    discountPercent: 13,
    featuredInHero: true,
    heroEyebrow: 'Главный по Яблокам · В наличии',
    heroPitch:
      'Запечатанный iPhone 18 Pro Max в оттенке Glacier. Проверим серийный номер при вас, установим банки и сохраним скидку −13% за наличные.',
    heroGlow:
      'radial-gradient(circle at 72% 32%, rgba(56, 189, 248, 0.34), rgba(99, 43, 240, 0.24) 45%, transparent 70%)',
    rating: 5.0,
    reviewCount: 42,
    warrantyMonths: 12,
    isIosNoRuStore: true,
    colors: [
      {
        id: 'glacier',
        name: 'Glacier',
        hex: '#AFC3D6',
        ringHex: '#38BDF8',
        image: assetUrl('images/iphone-glacier.jpg'),
      },
      {
        id: 'burgundy',
        name: 'Burgundy',
        hex: '#5D2E3B',
        ringHex: '#632BF0',
        image: assetUrl('images/iphone-burgundy.jpg'),
      },
      {
        id: 'silver',
        name: 'Silver',
        hex: '#D9D8D3',
        ringHex: '#94A3B8',
        image: assetUrl('images/iphone-glacier.jpg'),
        imageFilter: 'saturate(0.14) brightness(1.03)',
      },
      {
        id: 'obsidian',
        name: 'Obsidian',
        hex: '#26272B',
        ringHex: '#0F1117',
        image: assetUrl('images/iphone-burgundy.jpg'),
        imageFilter: 'saturate(0.08) brightness(0.92) contrast(1.06)',
      },
    ],
    configs: [
      { id: '256', label: '256 ГБ', cashDelta: 0, regularDelta: 0 },
      { id: '512', label: '512 ГБ', sublabel: 'Хит', cashDelta: 17000, regularDelta: 19000 },
      { id: '1tb', label: '1 ТБ', cashDelta: 39000, regularDelta: 43000 },
    ],
    simOptions: [
      {
        id: 'esim-only',
        label: 'eSim Only',
        note: 'Максимальная выгода, 2 активных eSIM',
        cashDelta: 0,
        regularDelta: 0,
      },
      {
        id: 'sim-esim',
        label: 'Sim + eSim',
        note: 'Физическая nano-SIM + eSIM',
        cashDelta: 4000,
        regularDelta: 5000,
      },
    ],
    stock: [
      {
        storeId: 'galaxy',
        storeName: 'КТК GALAXY',
        addressShort: 'Балтахинова, 15 · офис 332 (до 20:00)',
        inStock: true,
        pickupNote: 'Забрать через 15 мин',
      },
      {
        storeId: 'forum',
        storeName: 'ТРЦ FORUM',
        addressShort: 'Ленина, 39 · 3 этаж (до 22:00)',
        inStock: true,
        pickupNote: 'В наличии до 22:00',
      },
    ],
    highlights: [
      'Дисплей Super Retina XDR 6.9″ ProMotion 120 Гц',
      'Тройная Pro-камера 48 МП с 5× оптическим зумом',
      'До 34 часов видео + быстрая зарядка USB-C / MagSafe',
      'Проверка запечатанной коробки по серийному номеру до оплаты',
    ],
    specs: [
      { label: 'Дисплей', value: '6.9″ OLED ProMotion 1–120 Гц' },
      { label: 'Процессор', value: 'Apple A20 Pro (2 нм)' },
      { label: 'Корпус', value: 'Титан Grade 5 + Ceramic Shield' },
      { label: 'Камеры', value: '48 МП + 48 МП Ultra Wide + 48 МП 5× Tele' },
      { label: 'Связь', value: '5G, Wi-Fi 7, USB-C 10 Гбит/с' },
      { label: 'Гарантия iBig', value: '12 месяцев + ibig-service (4.9 ★)' },
    ],
    description:
      'Флагманский iPhone 18 Pro Max с матовым титановым корпусом и Pro-камерами 48 МП. В магазинах iBig Store проверим устройство до оплаты, перенесём данные со старого телефона и установим нужные банковские приложения за 15 минут.',
  },
  {
    id: 'macbook-pro-14-m5',
    slug: 'macbook-pro-14-m5',
    name: 'MacBook Pro 14 M5',
    shortName: 'MacBook Pro 14 M5',
    tagline: 'Чип M5 10-Core · Liquid Retina XDR · 24 часа работы',
    category: 'macbook',
    categoryLabel: 'MacBook',
    brand: 'Apple',
    badge: { text: 'Новинка', tone: 'graphite' },
    cashPrice: 193995,
    regularPrice: 214995,
    discountPercent: 10,
    featuredInHero: true,
    heroEyebrow: 'Станция для профи · Чип M5',
    heroPitch:
      'Space Black алюминий, 10-ядерный M5 и эталонный XDR-экран. Оформим Trade-in на ваш старый Mac или кредит FINBOX за 10 минут.',
    heroGlow:
      'radial-gradient(circle at 68% 36%, rgba(99, 43, 240, 0.36), rgba(56, 189, 248, 0.18) 52%, transparent 72%)',
    rating: 5.0,
    reviewCount: 19,
    warrantyMonths: 12,
    colors: [
      {
        id: 'space-black',
        name: 'Space Black',
        hex: '#232428',
        ringHex: '#632BF0',
        image: assetUrl('images/macbook-pro-m5.jpg'),
      },
      {
        id: 'silver',
        name: 'Silver',
        hex: '#D4D5D9',
        ringHex: '#94A3B8',
        image: assetUrl('images/macbook-pro-m5.jpg'),
        imageFilter: 'brightness(1.08) contrast(0.94)',
      },
    ],
    configs: [
      { id: '16-512', label: '16/512 ГБ', sublabel: 'M5 10-Core', cashDelta: 0, regularDelta: 0 },
      { id: '24-1tb', label: '24/1 ТБ', sublabel: 'M5 10-Core', cashDelta: 36000, regularDelta: 39000 },
      { id: '36-1tb', label: '36/1 ТБ', sublabel: 'M5 Pro', cashDelta: 88000, regularDelta: 96000 },
    ],
    stock: [
      {
        storeId: 'galaxy',
        storeName: 'КТК GALAXY',
        addressShort: 'Балтахинова, 15 · офис 332',
        inStock: true,
        pickupNote: 'В наличии · забрать сегодня',
      },
      {
        storeId: 'forum',
        storeName: 'ТРЦ FORUM',
        addressShort: 'Ленина, 39 · 3 этаж',
        inStock: false,
        pickupNote: 'Привезём из GALAXY за 2 ч',
      },
    ],
    highlights: [
      'Чип Apple M5: 10 ядер CPU, 10 ядер GPU, Neural Engine',
      'Экран 14.2″ Liquid Retina XDR mini-LED до 1600 нит',
      'Порты MagSafe 3, 3× Thunderbolt 4, HDMI 2.1, SDXC',
      'Начислим бонусы UDS на аксессуары и чехлы',
    ],
    specs: [
      { label: 'Экран', value: '14.2″ Liquid Retina XDR 120 Гц' },
      { label: 'Чип', value: 'Apple M5 (10-Core CPU / 10-Core GPU)' },
      { label: 'Автономность', value: 'До 24 часов воспроизведения видео' },
      { label: 'Звук', value: '6 динамиков с Spatial Audio' },
      { label: 'Вес', value: '1.55 кг' },
      { label: 'Гарантия iBig', value: '12 месяцев в Улан-Удэ' },
    ],
    description:
      'MacBook Pro 14 на новом процессоре M5 — абсолютная тишина, монтаж 4K/8K и сутки без розетки. Примем ваш старый ноутбук в Trade-in и поможем перенести рабочую среду.',
  },
  {
    id: 'dyson-airstrait-ht01',
    slug: 'dyson-airstrait-ht01',
    name: 'Dyson Airstrait HT01',
    shortName: 'Dyson Airstrait HT01',
    tagline: 'Выпрямление потоком воздуха · Без горячих пластин',
    category: 'dyson',
    categoryLabel: 'Dyson',
    brand: 'Dyson',
    badge: { text: 'Хит −15%', tone: 'violet' },
    cashPrice: 32995,
    regularPrice: 38995,
    discountPercent: 15,
    featuredInHero: true,
    heroEyebrow: 'Идеальный подарок · 100% оригинал',
    heroPitch:
      'Сушит и выпрямляет волосы направленным потоком воздуха без перегрева. В фирменном пакете iBig — готовый подарок прямо сегодня.',
    heroGlow:
      'radial-gradient(circle at 65% 38%, rgba(56, 189, 248, 0.32), rgba(70, 64, 232, 0.28) 50%, transparent 72%)',
    rating: 4.9,
    reviewCount: 64,
    warrantyMonths: 12,
    colors: [
      {
        id: 'prussian-blue',
        name: 'Prussian Blue',
        hex: '#283C63',
        ringHex: '#38BDF8',
        image: assetUrl('images/dyson-airstrait.jpg'),
      },
      {
        id: 'ceramic-pink',
        name: 'Ceramic Pink',
        hex: '#DDA9A2',
        ringHex: '#B77D76',
        image: assetUrl('images/dyson-airstrait.jpg'),
        imageFilter: 'hue-rotate(118deg) saturate(0.85) brightness(1.06)',
      },
      {
        id: 'nickel-copper',
        name: 'Nickel / Copper',
        hex: '#9B9FA6',
        ringHex: '#632BF0',
        image: assetUrl('images/dyson-airstrait.jpg'),
        imageFilter: 'saturate(0.32) brightness(1.05)',
      },
    ],
    configs: [
      { id: 'base', label: 'Базовый комплект', sublabel: 'Термоковрик в комплекте', cashDelta: 0, regularDelta: 0 },
      { id: 'case', label: '+ Фирменный чехол', sublabel: 'Подарочный бокс', cashDelta: 5500, regularDelta: 6000 },
    ],
    stock: [
      {
        storeId: 'galaxy',
        storeName: 'КТК GALAXY',
        addressShort: 'Балтахинова, 15 · офис 332',
        inStock: true,
        pickupNote: 'В наличии · фирменный пакет',
      },
      {
        storeId: 'forum',
        storeName: 'ТРЦ FORUM',
        addressShort: 'Ленина, 39 · 3 этаж',
        inStock: true,
        pickupNote: 'В наличии до 22:00',
      },
    ],
    highlights: [
      'Двигатель Dyson Hyperdymium™ 106 000 об/мин',
      'Режимы Wet и Dry + холодный обдув для фиксации',
      'Интеллектуальный контроль температуры 30 раз/сек',
      '100% оригинал с проверкой серийного номера на месте',
    ],
    specs: [
      { label: 'Мощность', value: '1600 Вт' },
      { label: 'Режимы нагрева', value: '80°C, 110°C, 140°C (Wet) / до 140°C (Dry)' },
      { label: 'Поток воздуха', value: '11.9 л/с под углом 45°' },
      { label: 'Защита', value: 'Автопауза через 3 сек, вилка с УЗО' },
      { label: 'Гарантия iBig', value: '12 месяцев' },
    ],
    description:
      'Dyson Airstrait HT01 меняет привычную укладку: никаких раскалённых пластин и ломкости волос. Направленный поток воздуха бережно высушивает и разглаживает пряди с естественным блеском.',
  },
  {
    id: 'apple-watch-ultra-4',
    slug: 'apple-watch-ultra-4',
    name: 'Apple Watch Ultra 4',
    shortName: 'Watch Ultra 4',
    tagline: 'Натуральный титан 49 мм · Сапфир · 72 часа автономии',
    category: 'watch',
    categoryLabel: 'Watch',
    brand: 'Apple',
    badge: { text: 'Новинка', tone: 'cyan' },
    cashPrice: 89995,
    regularPrice: 99995,
    discountPercent: 10,
    rating: 4.9,
    reviewCount: 27,
    warrantyMonths: 12,
    colors: [
      {
        id: 'natural-alpine',
        name: 'Natural Titanium',
        hex: '#A85F3C',
        ringHex: '#38BDF8',
        image: assetUrl('images/watch-ultra-4.jpg'),
      },
      {
        id: 'dark-titanium',
        name: 'Black Titanium',
        hex: '#2A2C30',
        ringHex: '#632BF0',
        image: assetUrl('images/watch-ultra-4.jpg'),
        imageFilter: 'saturate(0.2) brightness(0.84) contrast(1.1)',
      },
    ],
    configs: [
      { id: 'alpine-m', label: 'Alpine Loop M', sublabel: 'Запястье 145–190 мм', cashDelta: 0, regularDelta: 0 },
      { id: 'alpine-l', label: 'Alpine Loop L', sublabel: 'Запястье 165–210 мм', cashDelta: 0, regularDelta: 0 },
      { id: 'milanese', label: 'Milanese', sublabel: 'Титановый браслет', cashDelta: 11000, regularDelta: 12000 },
    ],
    stock: [
      {
        storeId: 'galaxy',
        storeName: 'КТК GALAXY',
        addressShort: 'Балтахинова, 15 · офис 332',
        inStock: true,
        pickupNote: 'Примерка ремешков на месте',
      },
      {
        storeId: 'forum',
        storeName: 'ТРЦ FORUM',
        addressShort: 'Ленина, 39 · 3 этаж',
        inStock: true,
        pickupNote: 'В наличии до 22:00',
      },
    ],
    highlights: [
      'Самый яркий сапфировый дисплей 3500 нит',
      'Двухчастотный GPS L1+L5 и водозащита WR100',
      'Титановый корпус 49 мм + программируемая кнопка Action',
      'До 72 часов в режиме энергосбережения',
    ],
    specs: [
      { label: 'Корпус', value: '49 мм, аэрокосмический титан' },
      { label: 'Стекло', value: 'Плоское сапфировое' },
      { label: 'Водозащита', value: '100 м, погружение до 40 м' },
      { label: 'Датчики', value: 'ЭКГ, пульс, температура, глубиномер' },
      { label: 'Гарантия iBig', value: '12 месяцев' },
    ],
    description:
      'Созданы для Байкала, спорта и повседневного стиля. В обоих магазинах iBig можно вживую примерить ремешки Alpine, Trail и Titanium Milanese перед покупкой.',
  },
  {
    id: 'ps5-slim',
    slug: 'ps5-slim',
    name: 'PlayStation 5 Slim',
    shortName: 'PS5 Slim',
    tagline: '4K 120 Гц · 1 ТБ SSD · DualSense в комплекте',
    category: 'gaming',
    categoryLabel: 'Консоли',
    brand: 'Sony',
    badge: { text: 'Хит', tone: 'graphite' },
    cashPrice: 85995,
    regularPrice: 93995,
    discountPercent: 9,
    rating: 4.9,
    reviewCount: 51,
    warrantyMonths: 12,
    colors: [
      {
        id: 'white',
        name: 'Glacier White',
        hex: '#F0F0EE',
        ringHex: '#38BDF8',
        image: assetUrl('images/ps5-slim.jpg'),
      },
    ],
    configs: [
      { id: 'digital', label: 'Digital 1 ТБ', sublabel: 'Без дисковода', cashDelta: 0, regularDelta: 0 },
      { id: 'disc', label: 'Disc 1 ТБ', sublabel: 'Ultra HD Blu-ray', cashDelta: 6000, regularDelta: 7000 },
      { id: 'bundle-2pad', label: '+ 2-й DualSense', sublabel: 'Выгодный набор', cashDelta: 7490, regularDelta: 8500 },
    ],
    stock: [
      {
        storeId: 'galaxy',
        storeName: 'КТК GALAXY',
        addressShort: 'Балтахинова, 15 · офис 332',
        inStock: true,
        pickupNote: 'Настроим аккаунт на месте',
      },
      {
        storeId: 'forum',
        storeName: 'ТРЦ FORUM',
        addressShort: 'Ленина, 39 · 3 этаж',
        inStock: true,
        pickupNote: 'В наличии до 22:00',
      },
    ],
    highlights: [
      'На 30% компактнее оригинальной PS5 + накопитель 1 ТБ',
      'Трассировка лучей, 4K HDR и частота до 120 кадров/с',
      'Геймпад DualSense с адаптивными триггерами и виброотдачей',
      'Помощь с аккаунтом PS Store и подпиской',
    ],
    specs: [
      { label: 'Накопитель', value: 'Сверхбыстрый SSD 1 ТБ' },
      { label: 'Видеовыход', value: 'HDMI 2.1, 4K 120 Гц, VRR, 8K' },
      { label: 'Звук', value: 'Tempest 3D AudioTech' },
      { label: 'Комплект', value: 'Консоль, DualSense, HDMI, кабели' },
      { label: 'Гарантия iBig', value: '12 месяцев' },
    ],
    description:
      'Обновлённая PlayStation 5 Slim с 1 ТБ встроенного SSD и легендарным геймпадом DualSense. Прямо в магазине подберём второй контроллер и поможем подключить библиотеку игр.',
  },
  {
    id: 'steam-deck-oled',
    slug: 'steam-deck-oled',
    name: 'Valve Steam Deck OLED',
    shortName: 'Steam Deck OLED',
    tagline: 'HDR OLED 90 Гц · До 12 часов игры · Вся библиотека Steam',
    category: 'gaming',
    categoryLabel: 'Консоли',
    brand: 'Valve',
    badge: { text: 'В наличии', tone: 'emerald' },
    cashPrice: 84995,
    regularPrice: 92995,
    discountPercent: 9,
    rating: 5.0,
    reviewCount: 33,
    warrantyMonths: 12,
    colors: [
      {
        id: 'obsidian',
        name: 'Matte Obsidian',
        hex: '#1E1F23',
        ringHex: '#632BF0',
        image: assetUrl('images/steam-deck-oled.jpg'),
      },
    ],
    configs: [
      { id: '512', label: '512 ГБ NVMe', sublabel: 'HDR OLED 90 Гц', cashDelta: 0, regularDelta: 0 },
      { id: '1tb', label: '1 ТБ NVMe', sublabel: 'Антиблик + кейс', cashDelta: 20000, regularDelta: 22000 },
    ],
    stock: [
      {
        storeId: 'galaxy',
        storeName: 'КТК GALAXY',
        addressShort: 'Балтахинова, 15 · офис 332',
        inStock: true,
        pickupNote: 'Забрать через 15 мин',
      },
      {
        storeId: 'forum',
        storeName: 'ТРЦ FORUM',
        addressShort: 'Ленина, 39 · 3 этаж',
        inStock: false,
        pickupNote: 'Привезём в FORUM за 2 ч',
      },
    ],
    highlights: [
      'Яркий 7.4″ HDR OLED-экран 90 Гц с идеальным чёрным',
      'Батарея 50 Вт·ч — на 30–50% дольше LCD-версии',
      'Тихая система охлаждения и быстрый Wi-Fi 6E',
      'Жёсткий дорожный кейс Valve в комплекте',
    ],
    specs: [
      { label: 'Дисплей', value: '7.4″ HDR OLED 1280×800, 90 Гц, 1000 нит' },
      { label: 'APU', value: 'AMD 6 нм Zen 2 + RDNA 2' },
      { label: 'Память', value: '16 ГБ LPDDR5 (6400 MT/s)' },
      { label: 'Батарея', value: '50 Вт·ч (3–12 часов геймплея)' },
      { label: 'Вес', value: '640 г' },
    ],
    description:
      'Полноценный игровой ПК в руках с OLED-экраном 90 Гц. Работает с вашей библиотекой Steam, поддерживает microSD и легко подключается к телевизору.',
  },
]

export const ADDON_SERVICES: AddonService[] = [
  {
    id: 'apps-restore',
    name: 'Установка банковских приложений',
    shortDesc: 'Восстановим привычные банки и сервисы на iPhone — хит по отзывам 2ГИС',
    price: 1500,
    duration: '15 мин',
    tag: 'Хит iOS',
    popular: true,
  },
  {
    id: 'glass-pro',
    name: 'Защитное стекло 3D + поклейка',
    shortDesc: 'Олеофобное покрытие, идеальная установка без пыли',
    price: 800,
    duration: '5 мин',
    tag: 'Защита',
    popular: true,
  },
  {
    id: 'data-transfer',
    name: 'Полный перенос данных',
    shortDesc: 'Фото, чаты, заметки и настройки со старого телефона',
    price: 2000,
    duration: '25 мин',
    tag: 'Настройка',
    popular: true,
  },
  {
    id: 'hydrogel-360',
    name: 'Бронеплёнка гидрогель 360°',
    shortDesc: 'Защита экрана и граней от микроцарапин',
    price: 1500,
    duration: '10 мин',
    tag: 'Защита',
  },
  {
    id: 'apple-id',
    name: 'Создание и настройка Apple ID',
    shortDesc: 'Безопасный аккаунт, iCloud и двухфакторная защита',
    price: 800,
    duration: '10 мин',
    tag: 'iOS',
  },
]

export const REPAIR_SERVICES = [
  {
    id: 'screen-iphone',
    device: 'iPhone',
    title: 'Замена дисплея (оригинал / сервис)',
    priceFrom: 5900,
    time: 'от 40 мин',
    warranty: 'до 12 мес',
    loaner: true,
  },
  {
    id: 'battery-iphone',
    device: 'iPhone',
    title: 'Замена аккумулятора без ошибки ёмкости',
    priceFrom: 3200,
    time: '30 мин',
    warranty: '12 мес',
    loaner: false,
  },
  {
    id: 'backglass',
    device: 'iPhone',
    title: 'Лазерная замена заднего стекла',
    priceFrom: 4500,
    time: '2 часа',
    warranty: '6 мес',
    loaner: true,
  },
  {
    id: 'macbook-clean',
    device: 'MacBook',
    title: 'Чистка, замена термопасты и диагностика',
    priceFrom: 3500,
    time: '1.5 часа',
    warranty: '6 мес',
    loaner: false,
  },
  {
    id: 'macbook-screen',
    device: 'MacBook',
    title: 'Замена матрицы / дисплейного модуля',
    priceFrom: 18500,
    time: '1 день',
    warranty: '12 мес',
    loaner: false,
  },
  {
    id: 'water-recovery',
    device: 'Все устройства',
    title: 'Срочное восстановление после попадания влаги',
    priceFrom: 4900,
    time: 'в день обращения',
    warranty: '6 мес',
    loaner: true,
  },
]

export const TRADE_IN_MODELS: TradeInModel[] = [
  {
    id: 'ip17pm',
    name: 'iPhone 17 Pro Max',
    category: 'iPhone',
    baseValue: 96000,
    storages: [
      { label: '256 ГБ', multiplier: 1 },
      { label: '512 ГБ', multiplier: 1.09 },
      { label: '1 ТБ', multiplier: 1.17 },
    ],
  },
  {
    id: 'ip16pm',
    name: 'iPhone 16 Pro Max',
    category: 'iPhone',
    baseValue: 74000,
    storages: [
      { label: '256 ГБ', multiplier: 1 },
      { label: '512 ГБ', multiplier: 1.08 },
      { label: '1 ТБ', multiplier: 1.15 },
    ],
  },
  {
    id: 'ip16p',
    name: 'iPhone 16 Pro',
    category: 'iPhone',
    baseValue: 64000,
    storages: [
      { label: '128 ГБ', multiplier: 0.94 },
      { label: '256 ГБ', multiplier: 1 },
      { label: '512 ГБ', multiplier: 1.08 },
    ],
  },
  {
    id: 'ip15p',
    name: 'iPhone 15 Pro / Pro Max',
    category: 'iPhone',
    baseValue: 49000,
    storages: [
      { label: '128 ГБ', multiplier: 0.93 },
      { label: '256 ГБ', multiplier: 1 },
      { label: '512 ГБ', multiplier: 1.09 },
    ],
  },
  {
    id: 'ip14p',
    name: 'iPhone 14 Pro / Pro Max',
    category: 'iPhone',
    baseValue: 35000,
    storages: [
      { label: '128 ГБ', multiplier: 0.95 },
      { label: '256 ГБ', multiplier: 1 },
      { label: '512 ГБ', multiplier: 1.07 },
    ],
  },
  {
    id: 'mba-m3',
    name: 'MacBook Air 13 / 15 M3',
    category: 'MacBook',
    baseValue: 66000,
    storages: [
      { label: '8 / 256 ГБ', multiplier: 0.92 },
      { label: '16 / 512 ГБ', multiplier: 1.06 },
    ],
  },
]

export const STORES: StoreLocation[] = [
  {
    id: 'galaxy',
    name: 'Филиал в КТК GALAXY',
    mall: 'КТК GALAXY',
    address: 'г. Улан-Удэ, ул. Балтахинова, 15',
    floor: '3 этаж, офис 332',
    landmark: 'Остановка «Мемориал Победы»',
    hours: 'Ежедневно 10:00 – 20:00',
    openHour: 10,
    closeHour: 20,
    rating2gis: '5.0',
    ratingsCount2gis: '1\u00A0285 оценок в 2ГИС',
    phone: '+7 (3012) 367-367',
    features: [
      'Главный шоурум + выдача онлайн-заказов за 15 мин',
      'Экспресс-оценка Trade-in за 5 минут',
      'Кредит и рассрочка FINBOX прямо в магазине',
      'Собственный ibig-service (4.9 ★) + подменный iPhone',
    ],
    yandexMapsUrl: 'https://yandex.ru/maps/?text=Улан-Удэ,+улица+Балтахинова,+15',
    twogisUrl:
      'https://2gis.ru/ulanude/firm/70000001032770295',
  },
  {
    id: 'forum',
    name: 'Филиал в ТРЦ FORUM',
    mall: 'ТРЦ FORUM',
    address: 'г. Улан-Удэ, ул. Ленина, 39',
    floor: '3 этаж, напротив «Углей»',
    landmark: 'Центр города, площадь Советов',
    hours: 'Ежедневно 10:00 – 22:00',
    openHour: 10,
    closeHour: 22,
    rating2gis: '4.8',
    ratingsCount2gis: '81 оценка в 2ГИС',
    phone: '+7 (983) 436-73-67',
    features: [
      'Открыты до 22:00 — удобно заехать вечером после работы',
      'Флагманы Apple, Dyson, консоли и оригинальные аксессуары',
      'Установка банков, перенос данных и поклейка стёкол',
      'Начисление и списание бонусов UDS до 30%',
    ],
    yandexMapsUrl: 'https://yandex.ru/maps/?text=Улан-Удэ,+улица+Ленина,+39',
    twogisUrl: 'https://2gis.ru/ulanude/search/ibig%20store%20Ленина%2039',
  },
]

export const BRAND_CONTACTS = {
  slogan: 'Главный по Яблокам',
  since: 'с 2012 года',
  phone: '+7 (3012) 367-367',
  phoneMobile: '+7 (983) 436-73-67',
  phoneHref: 'tel:+73012367367',
  email: 'applebig-work@inbox.ru',
  instagramHandle: '@ibigstore.ru',
  instagramUrl: 'https://www.instagram.com/ibigstore.ru/',
  instagramFollowers: '29 тыс.',
  telegramUrl: 'https://t.me/ibig_bot',
  vkUrl: 'https://vk.com/ibigstore03',
  udsUrl: 'https://ibigstore.uds.app/c/join/?ref=nwpg3242',
  twogisUrl: 'https://2gis.ru/ulanude/firm/70000001032770295',
  rating2gis: '5.0',
  reviewsCount2gis: '1 285',
  legalName: 'ИП Рабжаева Айна Баторовна',
  inn: 'ИНН 753613404898',
  city: 'Улан-Удэ',
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(Math.round(amount)) + ' ₽'
}

export function calcFinboxMonthly(price: number, months: number): number {
  const term = FINBOX_TERMS.find((t) => t.months === months) ?? FINBOX_TERMS[3]
  const total = price * (1 + term.ratePercent / 100)
  return Math.round(total / months)
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function isStoreCurrentlyOpen(): { open: boolean; label: string } {
  const now = new Date()
  const hour = now.getHours()
  if (hour >= 10 && hour < 20) {
    return { open: true, label: 'Открыто · FORUM до 22:00' }
  }
  if (hour >= 20 && hour < 22) {
    return { open: true, label: 'ТРЦ FORUM открыт до 22:00' }
  }
  return { open: false, label: 'Откроемся в 10:00' }
}
