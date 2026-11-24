import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env['DIRECT_URL'] });
const prisma = new PrismaClient({ adapter });

const PLACEHOLDER_PHOTO = 'https://placehold.co/800x600?text=Photo';

const CATEGORIES = [
  { slug: 'apteky', name: 'Аптеки' },
  { slug: 'khramy', name: 'Храми' },
  { slug: 'medytsyna', name: 'Медицина' },
  { slug: 'adminbudivli', name: 'Адмінбудівлі' },
  { slug: 'inshe', name: 'Інше' },
];

const EXAMPLES = [
  {
    slug: 'garnizonnyi-khram',
    title: 'Гарнізонний храм',
    category: 'khramy',
    status: 'good',
    description:
      'Підйомна платформа біля входу: людина на кріслі колісному потрапляє всередину без сторонньої допомоги.',
    address: 'пл. Музейна, 2',
    altText: 'Підйомна платформа біля бічного входу до храму',
    reactions: 23,
    checks: {
      entrance: 'yes',
      handrails: 'na',
      width: 'yes',
      threshold: 'yes',
      door: 'no',
      callButton: 'yes',
    },
    contacts: { website: 'https://example.org' },
  },
  {
    slug: 'apteka-na-horodotskii',
    title: 'Аптека на Городоцькій',
    category: 'apteky',
    status: 'bad',
    description:
      'Пандус занадто крутий і без поручнів, піднятися самостійно майже неможливо.',
    address: 'вул. Городоцька, 15',
    altText:
      'Вузькі сходи на три сходинки і крутий металевий пандус без поручнів',
    reactions: 12,
    checks: {
      entrance: 'no',
      handrails: 'no',
      width: 'yes',
      threshold: 'yes',
      door: 'yes',
      callButton: 'no',
    },
    contacts: {
      website: 'https://example.org',
      instagram: 'apteka_example',
      phone: '+380000000000',
    },
  },
  {
    slug: 'lvivska-ratusha',
    title: 'Львівська ратуша',
    category: 'adminbudivli',
    status: 'good',
    description:
      'Бруківку біля входу зашліфували: по ній зручно їхати на кріслі колісному та йти з тростиною.',
    address: 'пл. Ринок, 1',
    altText: 'Рівна зашліфована смуга бруківки, що веде до входу в ратушу',
    reactions: 31,
    checks: {
      entrance: 'yes',
      handrails: 'na',
      width: 'yes',
      threshold: 'yes',
      door: 'yes',
      callButton: 'na',
    },
    contacts: { website: 'https://example.org', phone: '+380000000000' },
  },
  {
    slug: 'medychnyi-tsentr-na-shevchenka',
    title: 'Медичний центр на Шевченка',
    category: 'medytsyna',
    status: 'good',
    description:
      'Пологий пандус з поручнями з обох боків і кнопка виклику персоналу біля дверей.',
    address: 'вул. Шевченка, 10',
    altText:
      'Пологий пандус з поручнями з обох боків, що веде до дверей медичного центру',
    reactions: 9,
    checks: {
      entrance: 'yes',
      handrails: 'yes',
      width: 'yes',
      threshold: 'yes',
      door: 'no',
      callButton: 'yes',
    },
    contacts: { phone: '+380000000000' },
  },
  {
    slug: 'apteka-bilia-opernoho',
    title: 'Аптека біля Оперного',
    category: 'apteky',
    status: 'bad',
    description: 'Вхід лише сходами, кнопки для виклику фармацевта немає.',
    address: 'просп. Свободи, 30',
    altText: 'Чотири сходинки до дверей аптеки, пандуса і кнопки виклику немає',
    reactions: 7,
    checks: {
      entrance: 'no',
      handrails: 'no',
      width: 'yes',
      threshold: 'na',
      door: 'yes',
      callButton: 'no',
    },
    contacts: {},
  },
  {
    slug: 'kaviarnia-bilia-opernoho',
    title: 'Кав’ярня біля Оперного',
    category: 'inshe',
    status: 'partial',
    description:
      'Всередині широкі проходи і доступна вбиральня, але на вході високий поріг і важкі двері.',
    address: 'просп. Свободи, 28',
    altText: 'Зал кав’ярні з широкими проходами між столиками',
    reactions: 14,
    checks: {
      entrance: 'yes',
      handrails: 'na',
      width: 'yes',
      threshold: 'no',
      door: 'no',
      callButton: 'yes',
    },
    contacts: { instagram: 'kaviarnia_example' },
  },
] as const;

async function main() {
  for (const category of CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category,
    });
  }

  for (const example of EXAMPLES) {
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: example.category },
    });

    const data = {
      title: example.title,
      description: example.description,
      address: example.address,
      photoUrl: PLACEHOLDER_PHOTO,
      altText: example.altText,
      ...example.contacts,
      ...example.checks,
      status: example.status,
      state: 'published' as const,
      categoryId: category.id,
      publishedAt: new Date(),
    };

    const saved = await prisma.example.upsert({
      where: { slug: example.slug },
      update: data,
      create: { slug: example.slug, ...data },
    });

    const reactions = Array.from({ length: example.reactions }, (_, i) => ({
      exampleId: saved.id,
      deviceId: `seed-${i}`,
    }));
    await prisma.reaction.createMany({ data: reactions, skipDuplicates: true });
  }

  console.log(
    `Категорій: ${await prisma.category.count()}, прикладів: ${await prisma.example.count()}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
