export const PROMOTION_OPTIONS = [
  { id: 'highlight', label: 'Выделение карточки цветом', pricePerDay: 150 },
  { id: 'top', label: 'Поднятие в топ ленты', pricePerDay: 250 },
  { id: 'vip', label: 'VIP-бейдж «Проверенный автор»', pricePerDay: 350 },
];

export function calculatePromotion(selectedIds = [], days = 1) {
  const safeDays = Math.max(1, Math.min(30, Number(days) || 1));
  const activeOptions = PROMOTION_OPTIONS.filter((opt) => selectedIds.includes(opt.id));

  const dailySum = activeOptions.reduce((sum, opt) => sum + opt.pricePerDay, 0);
  const optionsTotal = dailySum * safeDays;

  // Пакетная скидка 15% при выборе 2 и более опций продвижения
  const discountPercent = activeOptions.length >= 2 ? 15 : 0;
  const discountAmount = Math.round((optionsTotal * discountPercent) / 100);
  const finalTotal = optionsTotal - discountAmount;

  return {
    basePrice: 0,
    optionsTotal,
    discountPercent,
    discountAmount,
    finalTotal,
    days: safeDays,
  };
}
