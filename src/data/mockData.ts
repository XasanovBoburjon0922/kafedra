import { NewsItem, Teacher, Partner } from '../types';

export const navigationItems = [
  { id: 1, label: 'Home', href: '#home' },
  { id: 2, label: 'News', href: '#news' },
  { id: 3, label: 'Teachers', href: '#teachers' },
  { id: 4, label: 'Partners', href: '#partners' },
  { id: 5, label: 'About', href: '#about' },
  { id: 6, label: 'Contact', href: '#contact' },
];

export const heroContent = {
  title: 'Muhammad al-Xorazmiy nomidagi Toshkent Axborot Texnologiyalari Universiteti',
  subtitle: 'Multimedia texnologiyalari kafedrasi - innovatsiyalar markazi',
  description: 'Zamonaviy texnologiyalar va ilmiy tadqiqotlar orqali kelajak IT mutaxassislarini tayyorlaymiz. Al-Xorazmiy merosini zamonaviy talim bilan birlashtiramiz.',
  followText: 'Bizni ijtimoiy tarmoqlarda kuzating va yangiliklardan xabardor boling:',
  socialLinks: [
    { name: 'Facebook', icon: 'facebook', url: 'https://facebook.com/tatuuz' },
    { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/tatu_multimedia' },
    { name: 'YouTube', icon: 'youtube', url: 'https://youtube.com/tatu' },
    { name: 'Telegram', icon: 'send', url: 'https://t.me/tatu_multimedia' }
  ]
};

export const newsData: NewsItem[] = [
  {
    id: 1,
    title: 'Yangi o\'quv yili: Innovatsion dasturlar va loyihalar',
    excerpt: '2024-2025 o\'quv yili boshlanishi munosabati bilan yangi texnologiyalar taqdim etildi',
    content: `
      <p>2024-2025 o'quv yili boshlanishi munosabati bilan Toshkent Axborot Texnologiyalari Universiteti Multimedia Texnologiyalari kafedrasida tantanali marosim bo'lib o'tdi.</p>
      <p>Marosimda kafedra professor-o'qituvchilari, yangi qabul qilingan talabalar va ularning ota-onalari ishtirok etdi. Kafedra boshlig'i Prof. Dr. Muhammad Aliyev o'z nutqida yangi o'quv yilining asosiy vazifalarini belgilab berdi.</p>
      <h3>Asosiy yangiliklar:</h3>
      <ul>
        <li>AI asosidagi multimedia dasturlari</li>
        <li>VR/AR loyihalari uchun yangi laboratoriyalar</li>
        <li>Xalqaro hamkorlik dasturlari kengaytirildi</li>
        <li>200+ yangi talaba qabul qilindi</li>
      </ul>
      <p>Kafedra talabalar uchun masterklasslar va hackathonlar tashkil etishni rejalashtirmoqda.</p>
    `,
    date: '2024-09-01',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
    category: 'Ta\'lim',
    author: 'Prof. Dr. Muhammad Aliyev',
    tags: ['o\'quv yili', 'innovatsiya', 'multimedia', 'talabalar']
  },
];

export const teachersData: Teacher[] = [
  {
    id: 1,
    name: 'Prof. Dr. Muhammad Aliyev',
    position: 'Kafedra boshlig\'i',
    specialization: 'Multimedia texnologiyalari va AI',
    experience: '18 yil',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600',
    description: 'Multimedia va sun\'iy intellekt sohasida xalqaro tajribaga ega. 150+ ilmiy ishlar muallifi, ko\'plab xalqaro loyihalarda ishtirok etgan.',
    education: [
      'PhD in Computer Science - MIT (2010)',
      'Master in Multimedia Technologies - Stanford (2007)',
      'Bachelor in Computer Engineering - TATU (2005)'
    ],
    publications: [
      'AI in Multimedia Systems (2024)',
      'Advanced Digital Processing (2023)',
      'Interactive VR Technologies (2022)',
      'Machine Learning for Media (2021)'
    ],
    courses: [
      'AI in Multimedia',
      'Digital Signal Processing',
      'Computer Graphics Advanced',
      'Research in IT'
    ],
    email: 'm.aliyev@tatu.uz',
    phone: '+998 71 203 44 45'
  },
];

export const partnersData: Partner[] = [
  {
    id: 1,
    name: 'Microsoft Uzbekistan',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    description: 'Microsoft bilan hamkorlikda Azure bulutli texnologiyalari va AI dasturlari bo\'yicha sertifikatsiya dasturlari amalga oshirilmoqda.',
    website: 'https://microsoft.com/uz',
    partnership_type: 'Texnologik va ta\'lim hamkorligi',
    since: '2018'
  },
];

export const contactInfo = {
  phone: '+998 (71) 203 44 44',
  email: 'info@tatu.uz',
  address: 'Toshkent shahar, Amir Temur ko\'chasi, 108-uy',
  workingHours: 'Dushanba-Juma: 9:00 - 18:00',
  socialContacts: [
    { name: 'Telegram', icon: 'send', url: 'https://t.me/tatu_multimedia', color: 'bg-blue-500 hover:bg-blue-600' },
    { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/tatu_multimedia', color: 'bg-pink-500 hover:bg-pink-600' },
    { name: 'YouTube', icon: 'youtube', url: 'https://youtube.com/tatu', color: 'bg-red-500 hover:bg-red-600' }
  ]
};

export const aboutSection = {
  title: 'Toshkent Axborot Texnologiyalari Universiteti Multimedia Texnologiyalari Kafedrasi',
  subtitle: 'Innovatsiyalar va Texnologiyalar Markazi',
  description: 'Bizning kafedra axborot texnologiyalari, multimedia tizimlari va raqamli innovatsiyalar bo\'yicha yetakchi ta\'lim va tadqiqot markazidir. Xalqaro standartlarga mos keladigan ta\'lim beramiz.',
  teamImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0dd4c6?auto=format&fit=crop&q=80&w=800',
  contacts: [
    { label: 'Telefon', value: '+998 (71) 203 44 44', icon: 'phone' },
    { label: 'Telegram', value: '@tatu_multimedia', icon: 'send' },
    { label: 'Instagram', value: '@tatu_multimedia', icon: 'instagram' },
    { label: 'YouTube', value: 'TATU Official', icon: 'youtube' }
  ]
};