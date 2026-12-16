export function formatCurrency(value) {
  const num = Number(value) || 0;
  return `${num.toLocaleString('ru-RU')} ₽`;
}

export const STATUS_LABELS = {
  active: 'Сбор открыт',
  reserved: 'В разработке (резерв)',
  archived: 'Сбор закрыт (архив)',
};

export function formatStatus(status) {
  return STATUS_LABELS[status] || 'Неизвестно';
}
