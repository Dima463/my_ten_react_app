export function validatePriceRange(minPrice, maxPrice) {
  const hasMin = minPrice !== '' && minPrice !== null && minPrice !== undefined;
  const hasMax = maxPrice !== '' && maxPrice !== null && maxPrice !== undefined;

  const minVal = hasMin ? Number(minPrice) : null;
  const maxVal = hasMax ? Number(maxPrice) : null;

  if (hasMin && (Number.isNaN(minVal) || minVal < 0)) {
    return 'Минимальная сумма сбора не может быть отрицательной.';
  }
  if (hasMax && (Number.isNaN(maxVal) || maxVal < 0)) {
    return 'Максимальная сумма сбора не может быть отрицательной.';
  }
  if (hasMin && hasMax && minVal > maxVal) {
    return 'Минимальная сумма не должна превышать максимальную (min <= max).';
  }
  return '';
}

export const DESCRIPTION_SOFT_LIMIT = 300;

export function validateAdForm(values) {
  const errors = {};

  if (!values.title || values.title.trim().length < 5) {
    errors.title = 'Укажите название мода (минимум 5 символов).';
  }
  if (!values.category || !values.category.trim()) {
    errors.category = 'Выберите игру / категорию мода.';
  }
  if (!values.city || values.city.trim().length < 2) {
    errors.city = 'Укажите движок или платформу (например, UE5, REDengine 4).';
  }

  const priceNum = Number(values.price);
  if (values.price === '' || Number.isNaN(priceNum) || priceNum <= 0) {
    errors.price = 'Целевая сумма сбора должна быть больше 0 ₽.';
  }

  if (!values.description || values.description.trim().length < 15) {
    errors.description = 'Опишите состав мода подробнее (минимум 15 символов).';
  }

  return errors;
}
