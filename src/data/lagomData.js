import barber1 from '../assets/barbers/Сергій.jpg';
import barber2 from '../assets/barbers/Володимир.jpg';
import barber3 from '../assets/barbers/Уляна.jpg';
import barber4 from '../assets/barbers/Інна.jpg';
import barber5 from '../assets/barbers/Максим.jpg';
import barber6 from '../assets/barbers/Стас.jpg';
import barber7 from '../assets/barbers/Леся.jpg';
import barber8 from '../assets/barbers/Марʼяна.jpg';
export const BRAND = {
  name: 'LAGOM × FORMA',
  tagline: 'Точна форма, спокійний ритм і чоловічий сервіс у двох локаціях',
  instagramUrl: 'https://www.instagram.com/lagomxforma.barber/',
  instagramHandle: '@lagomxforma.barber',
  owner: 'Сергій Глєбов',
};

export function formatPrice(price) {
  if (price === null || price === undefined) return '';
  const str = String(price).trim();
  if (!str) return '';
  if (str.includes('%')) return str;
  if (/^\d+(\.\d+)?$/.test(str)) return `${str} грн`;
  if (/^від\s+\d+(\.\d+)?$/i.test(str)) return `${str} грн`;
  return str;
}

export const LOCATIONS = [
  {
    id: 'forma',
    brandName: 'FORMA',
    title: 'FORMA — Угорники',
    shortName: 'FORMA · Угорники',
    district: 'Угорники',
    address: 'вул. Героїв Миколаєва 129a, с. Угорники, Івано-Франківська обл.',
    hours: 'Пн–Нд: 10:00 – 20:00',
    phone: '+380683393209',
    phoneDisplay: '+38 (068) 339-32-09',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=вул.+Героїв+Миколаєва+Угорники+Івано-Франківськ',
    description:
      'Локація в Угорниках з фокусом на чітку геометрію стрижок, чисті переходи та комфортну атмосферу.',
  },
  {
    id: 'lagom',
    brandName: 'LAGOM',
    title: 'LAGOM — Каскад',
    shortName: 'LAGOM · Каскад',
    district: 'Каскад',
    address: 'вул. Європейська, 3 (м-н Каскад), Івано-Франківськ',
    hours: 'Пн–Нд: 10:00 – 20:00',
    phone: '+380969595195',
    phoneDisplay: '+38 (096) 959-51-95',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=вул.+Європейська+3+Івано-Франківськ',
    description:
      'Локація на Каскаді — баланс стриманого стилю, уваги до деталей і зручного сервісу щодня.',
  },
];

export const POPULAR_SERVICES = [
  {
    id: 'haircut',
    category: 'Стрижки',
    title: 'Знижка на першу стрижку',
    duration: '45–60 хв',
    price: '15%',
    description:
      'Підбір форми під будову голови та структуру волосся, миття голови та фінішна укладка.',
  },
  {
    id: 'combo', // вкажи точний id комплексу з SERVICES
    category: 'Комплекси',
    title: 'Стрижка + Борода',
    duration: '75 хв',
    price: 'від 650',
    description:
      'Комплексний візит: продумана стрижка та оформлення бороди в єдиному стилі.',
  },
  {
    id: 'beard', // вкажи точний id бороди з SERVICES
    category: 'Стрижки',
    title: 'Стрижка ножицями',
    duration: '90 хв',
    price: 'від 450',
    description:
      'Побудова чіткого контуру, корекція довжини, догляд та укладка бороди.',
  },
];

export const SERVICES = [
  {
    id: 'mens-haircut',
    category: 'Стрижки',
    title: 'Чоловіча стрижка',
    duration: '1 г – 1 г 15 хв',
    price: 'від 400',
    description: 'Підбір форми під будову голови та структуру волосся, миття голови та фінішна укладка.',
  },
  {
    id: 'haircut-beard',
    category: 'Комплекси',
    title: 'Чоловіча стрижка + борода',
    duration: '1 г 45 хв – 2 г',
    price: 'від 650',
    description: 'Комплексний візит: продумана стрижка та оформлення бороди в єдиному стилі.',
  },
  {
    id: 'kids-haircut',
    category: 'Стрижки',
    title: 'Дитяча стрижка',
    duration: '1 г 15 хв',
    price: 'від 400',
    description: 'Акуратна стрижка з урахуванням структури волосся та комфорту дитини.',
  },
  {
    id: 'beard-mustache',
    category: 'Борода',
    title: 'Стрижка бороди та вусів',
    duration: '1 г',
    price: 'від 300',
    description: 'Побудова чіткого контуру, корекція довжини бороди та вусів, догляд і укладка.',
  },
  {
    id: 'beard-trim',
    category: 'Борода',
    title: 'Стрижка бороди',
    duration: '1 г',
    price: 'від 300',
    description: 'Оформлення форми, чітка лінія та догляд за бородою.',
  },
  {
    id: 'styling',
    category: 'Стрижки',
    title: 'Укладка',
    duration: '15 хв',
    price: 'від 150',
    description: 'Швидка фінішна укладка волосся стайлінгом перед подією або зустріччю.',
  },
  {
    id: 'wax',
    category: 'Догляд',
    title: 'Віск',
    duration: '15 хв',
    price: 'від 150',
    description: 'Делікатне видалення небажаного волосся воском.',
  },
];

// TODO: Підставити реальних майстрів мережі та їхні спеціалізації
export const BARBERS = [
  {
    id: 'barber-1',
    name: 'Сергій',
    role: 'Старший Барбер',
    photo: barber1,
    locationIds: ['forma', 'lagom'],
    experience: 'Досвід у барберінгу',
    specialty: 'Класика, Fade, робота з текстурою',
    bio: 'Уважний підхід до форми та чистоти ліній у локації FORMA на Героїв Миколаєва.',
  },
  {
    id: 'barber-forma-2',
    name: 'Володимир',
    role: 'Старший Барбер',
    photo: barber2,
    locationId: 'lagom',
    experience: 'Досвід у барберінгу',
    specialty: 'Стрижки та моделювання бороди',
    bio: 'Підбирає стрижку під щоденний стиль і допомагає з простим доглядом удома.',
  },
  {
    id: 'barber-lagom-1',
    name: 'Уляна',
    role: 'Барбер',
    locationId: 'lagom',
    photo: barber3,
    experience: 'Досвід у барберінгу',
    specialty: 'Чоловічі стрижки, контуринг бороди',
    bio: 'Працює в локації LAGOM на Каскаді — акцент на акуратність і комфорт клієнта.',
  },
  {
    id: 'barber-lagom-2',
    name: 'Інна',
    role: 'Барбер',
    locationId: 'lagom',
    photo: barber4,
    experience: 'Досвід у барберінгу',
    specialty: 'Сучасні форми та комплекси',
    bio: 'Поєднує точну техніку з невимушеною атмосферою сучасної перукарні.',
  },
  {
    id: 'barber-lagom-3',
    name: 'Максим',
    role: 'Барбер',
    locationId: 'lagom',
    photo: barber5,
    experience: 'Досвід у барберінгу',
    specialty: 'Сучасні форми та комплекси',
    bio: 'Поєднує точну техніку з невимушеною атмосферою сучасної перукарні.',
  },
  {
    id: 'barber-lagom-4',
    name: 'Стас',
    role: 'Барбер',
    locationId: 'lagom',
    photo: barber6,
    experience: 'Досвід у барберінгу',
    specialty: 'Сучасні форми та комплекси',
    bio: 'Поєднує точну техніку з невимушеною атмосферою сучасної перукарні.',
  },
  {
    id: 'barber-lagom-5',
    name: 'Леся',
    role: 'Молодший Барбер',
    locationId: 'lagom',
    photo: barber7,
    experience: 'Досвід у барберінгу',
    specialty: 'Сучасні форми та комплекси',
    bio: 'Поєднує точну техніку з невимушеною атмосферою сучасної перукарні.',
  },
   {
    id: 'barber-lagom-6',
    name: 'Марʼяна',
    role: 'Молодший Барбер',
    locationId: 'lagom',
    photo: barber8,
    experience: 'Досвід у барберінгу',
    specialty: 'Сучасні форми та комплекси',
    bio: 'Поєднує точну техніку з невимушеною атмосферою сучасної перукарні.',
  },
];

export const TIME_SLOTS = [
  '10:00',
  '11:30',
  '13:00',
  '14:30',
  '16:00',
  '17:30',
  '19:00',
];