export const INITIAL_MOD_ADS = [
  {
    id: 'mod-101',
    title: 'Сюжетное дополнение «Тени Врат» с озвучкой',
    category: "Baldur's Gate 3",
    price: 45000,
    status: 'active',
    city: 'Divinity Engine 4.0',
    image: '/placeholder.svg',
    description: 'Новая ветка квестов на 4 часа геймплея в третьем акте, 3 новых компаньона и полная адаптация кинематографических диалогов.',
    isOwn: false,
    promotionOptions: { selected: ['highlight', 'top'], days: 7 },
  },
  {
    id: 'mod-102',
    title: 'Реалистичная физика погоды и ночной неон Пасифики',
    category: 'Cyberpunk 2077',
    price: 28000,
    status: 'active',
    city: 'REDengine 4',
    image: '/placeholder.svg',
    description: 'Переработка шейдеров мокрого асфальта, объемный туман, отражения луж и динамические циклы ливней без потери FPS.',
    isOwn: false,
    promotionOptions: { selected: ['vip'], days: 5 },
  },
  {
    id: 'mod-103',
    title: 'Глобальный ребаланс боевой системы и ИИ противников',
    category: 'The Witcher 3',
    price: 19500,
    status: 'reserved',
    city: 'REDengine 3',
    image: '/placeholder.svg',
    description: 'Умное парирование, переработка знаков, новые анимации уклонений и настраиваемая сложность схваток с боссами.',
    isOwn: false,
    promotionOptions: { selected: [], days: 1 },
  },
  {
    id: 'mod-104',
    title: 'Пак модульных интерьеров и освещения для квартир',
    category: 'Unreal Engine 5',
    price: 15000,
    status: 'active',
    city: 'UE 5.4 (Lumen)',
    image: '/placeholder.svg',
    description: 'Набор из 60 оптимизированных ассетов городской квартиры с настроенными пресетами заката, ночи и дождя за окном.',
    isOwn: false,
    promotionOptions: { selected: ['highlight'], days: 3 },
  },
  {
    id: 'mod-105',
    title: 'Хардкорное выживание и система лагерей в Скайриме',
    category: 'Skyrim SE',
    price: 12000,
    status: 'archived',
    city: 'Creation Engine',
    image: '/placeholder.svg',
    description: 'Сбор средств успешно завершён. Мод включает систему голода, усталости, крафта палаток и динамическую смену сезонов.',
    isOwn: false,
    promotionOptions: { selected: [], days: 1 },
  },
];

function delayWithSignal(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Запрос отменён пользователем', 'AbortError'));
      return;
    }

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      reject(new DOMException('Запрос отменён пользователем', 'AbortError'));
    }

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export async function fetchAds({ query = '', sourceAds = INITIAL_MOD_ADS, signal } = {}) {
  await delayWithSignal(260, signal);

  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [...sourceAds];
  }

  return sourceAds.filter(
    (ad) =>
      ad.title.toLowerCase().includes(normalized) ||
      ad.category.toLowerCase().includes(normalized) ||
      ad.description.toLowerCase().includes(normalized) ||
      ad.city.toLowerCase().includes(normalized)
  );
}

export async function fetchAdById(id, { sourceAds = INITIAL_MOD_ADS, signal } = {}) {
  await delayWithSignal(200, signal);

  const found = sourceAds.find((item) => item.id === id);
  if (!found) {
    throw new Error('Заявка на мод не найдена.');
  }
  return found;
}
