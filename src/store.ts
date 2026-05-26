export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: string;
  tags: string[];
  icon: string;
  popular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const categories = [
  { value: 'all', label: 'Все' },
  { value: 'web', label: 'Веб-сайты' },
  { value: 'game', label: 'Игры' },
  { value: 'app', label: 'Приложения' },
  { value: 'bot', label: 'Боты' },
  { value: 'design', label: 'Дизайн' },
];

export const products: Product[] = [
  {
    id: 1,
    title: 'Лендинг',
    description: 'Одностраничный сайт-визитка с адаптивной вёрсткой, анимациями и формой обратной связи.',
    price: 12000,
    oldPrice: 18000,
    category: 'web',
    tags: ['React', 'Tailwind', '3-5 дней'],
    icon: '🌐',
    popular: true,
  },
  {
    id: 2,
    title: 'Интернет-магазин',
    description: 'Полноценный магазин с каталогом, корзиной, оплатой и админ-панелью для управления товарами.',
    price: 55000,
    oldPrice: 70000,
    category: 'web',
    tags: ['Next.js', 'PostgreSQL', '2-4 нед.'],
    icon: '🛒',
  },
  {
    id: 3,
    title: 'Корпоративный сайт',
    description: 'Многостраничный сайт для бизнеса с CMS, SEO-оптимизацией и интеграциями.',
    price: 35000,
    category: 'web',
    tags: ['React', 'Node.js', '1-2 нед.'],
    icon: '🏢',
  },
  {
    id: 4,
    title: '2D Платформер',
    description: 'Казуальная 2D игра с уровнями, анимациями персонажей и системой очков.',
    price: 40000,
    category: 'game',
    tags: ['Unity', 'C#', '2-4 нед.'],
    icon: '🎮',
    popular: true,
  },
  {
    id: 5,
    title: '3D Шутер / RPG',
    description: 'Полноценная 3D игра с открытым миром, AI врагов, инвентарём и сюжетом.',
    price: 180000,
    category: 'game',
    tags: ['Unreal', 'C++', '2-4 мес.'],
    icon: '🔫',
  },
  {
    id: 6,
    title: 'Мобильная игра',
    description: 'Казуальная мобильная игра для iOS/Android с монетизацией и таблицей лидеров.',
    price: 60000,
    category: 'game',
    tags: ['Unity', 'C#', '3-6 нед.'],
    icon: '📱',
  },
  {
    id: 7,
    title: 'Мобильное приложение',
    description: 'Кроссплатформенное приложение для iOS и Android с современным UI и push-уведомлениями.',
    price: 80000,
    category: 'app',
    tags: ['React Native', 'Firebase', '3-6 нед.'],
    icon: '📲',
    popular: true,
  },
  {
    id: 8,
    title: 'Telegram-бот',
    description: 'Чат-бот с кнопками, командами, интеграцией с API и базой данных.',
    price: 8000,
    oldPrice: 12000,
    category: 'bot',
    tags: ['Python', 'aiogram', '2-5 дней'],
    icon: '🤖',
  },
  {
    id: 9,
    title: 'Telegram Mini App',
    description: 'Полноценное веб-приложение внутри Telegram с авторизацией и оплатой.',
    price: 25000,
    category: 'bot',
    tags: ['React', 'TG API', '1-2 нед.'],
    icon: '💎',
  },
  {
    id: 10,
    title: 'Discord-бот',
    description: 'Бот для Discord-сервера: модерация, музыка, мини-игры, экономика.',
    price: 10000,
    category: 'bot',
    tags: ['Node.js', 'discord.js', '3-7 дней'],
    icon: '🎧',
  },
  {
    id: 11,
    title: 'UI/UX дизайн сайта',
    description: 'Макет в Figma: структура, дизайн всех страниц, адаптив, UI-кит.',
    price: 15000,
    category: 'design',
    tags: ['Figma', 'UI/UX', '3-7 дней'],
    icon: '🎨',
  },
  {
    id: 12,
    title: 'Редизайн',
    description: 'Обновление дизайна существующего сайта или приложения в современном стиле.',
    price: 20000,
    category: 'design',
    tags: ['Figma', 'Анализ', '5-10 дней'],
    icon: '✨',
  },
];
