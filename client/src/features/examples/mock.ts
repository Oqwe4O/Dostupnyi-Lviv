export type Status = 'good' | 'partial' | 'bad';

export type CheckValue = 'yes' | 'no' | 'na';

export type Example = {
  id: number;
  slug: string;
  title: string;
  category: string;
  status: Status;
  description: string;
  address: string;
  photoUrl: string | null;
  altText: string;
  reactions: number;
  checks: Record<string, CheckValue>;
  mapsUrl: string;
  contacts: {
    website?: string;
    instagram?: string;
    phone?: string;
  };
};


export const mockExamples: Example[] = [
  {
    id: 1,
    slug: 'garnizonnyi-khram',
    title: 'Гарнізонний храм',
    category: 'Храми',
    status: 'good',
    description:
      'Підйомна платформа біля входу: людина на кріслі колісному потрапляє всередину без сторонньої допомоги.',
    address: 'пл. Музейна, 2',
    photoUrl: null,
    altText: 'Підйомна платформа біля бічного входу до храму',
    reactions: 23,
    checks: { entrance: 'yes', handrails: 'na', width: 'yes', threshold: 'yes', door: 'no', callButton: 'yes' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=пл. Музейна, 2, Львів',
    contacts: { website: 'https://example.org' },
  },
  {
    id: 2,
    slug: 'apteka-na-horodotskii',
    title: 'Аптека на Городоцькій',
    category: 'Аптеки',
    status: 'bad',
    description: 'Пандус занадто крутий і без поручнів, піднятися самостійно майже неможливо.',
    address: 'вул. Городоцька, 15',
    photoUrl: null,
    altText: 'Вузькі сходи на три сходинки і крутий металевий пандус без поручнів',
    reactions: 12,
    checks: { entrance: 'no', handrails: 'no', width: 'yes', threshold: 'yes', door: 'yes', callButton: 'no' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=вул. Городоцька, 15, Львів',
    contacts: { website: 'https://example.org', instagram: 'apteka_example', phone: '+380000000000' },
  },
  {
    id: 3,
    slug: 'lvivska-ratusha',
    title: 'Львівська ратуша',
    category: 'Адмінбудівлі',
    status: 'good',
    description:
      'Бруківку біля входу зашліфували: по ній зручно їхати на кріслі колісному та йти з тростиною.',
    address: 'пл. Ринок, 1',
    photoUrl: null,
    altText: 'Рівна зашліфована смуга бруківки, що веде до входу в ратушу',
    reactions: 31,
    checks: { entrance: 'yes', handrails: 'na', width: 'yes', threshold: 'yes', door: 'yes', callButton: 'na' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=пл. Ринок, 1, Львів',
    contacts: { website: 'https://example.org', phone: '+380000000000' },
  },
  {
    id: 4,
    slug: 'medychnyi-tsentr-na-shevchenka',
    title: 'Медичний центр на Шевченка',
    category: 'Медицина',
    status: 'good',
    description: 'Пологий пандус з поручнями з обох боків і кнопка виклику персоналу біля дверей.',
    address: 'вул. Шевченка, 10',
    photoUrl: null,
    altText: 'Пологий пандус з поручнями з обох боків, що веде до дверей медичного центру',
    reactions: 9,
    checks: { entrance: 'yes', handrails: 'yes', width: 'yes', threshold: 'yes', door: 'no', callButton: 'yes' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=вул. Шевченка, 10, Львів',
    contacts: { phone: '+380000000000' },
  },
  {
    id: 5,
    slug: 'apteka-bilia-opernoho',
    title: 'Аптека біля Оперного',
    category: 'Аптеки',
    status: 'bad',
    description: 'Вхід лише сходами, кнопки для виклику фармацевта немає.',
    address: 'просп. Свободи, 30',
    photoUrl: null,
    altText: 'Чотири сходинки до дверей аптеки, пандуса і кнопки виклику немає',
    reactions: 7,
    checks: { entrance: 'no', handrails: 'no', width: 'yes', threshold: 'na', door: 'yes', callButton: 'no' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=просп. Свободи, 30, Львів',
    contacts: {},
  },
  {
    id: 6,
    slug: 'kaviarnia-bilia-opernoho',
    title: 'Кав’ярня біля Оперного',
    category: 'Інше',
    status: 'partial',
    description: 'Всередині широкі проходи і доступна вбиральня, але на вході високий поріг і важкі двері.',
    address: 'просп. Свободи, 28',
    photoUrl: null,
    altText: 'Зал кав’ярні з широкими проходами між столиками',
    reactions: 14,
    checks: { entrance: 'yes', handrails: 'na', width: 'yes', threshold: 'no', door: 'no', callButton: 'yes' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=просп. Свободи, 28, Львів',
    contacts: { instagram: 'kaviarnia_example' },
  },
];

export const mockStats = { total: 24, good: 12, partial: 5, bad: 7 };
