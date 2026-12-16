import { useMemo } from 'react';
import { calculatePromotion, PROMOTION_OPTIONS } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';
import styles from './PromotionCalculator.module.css';

export function PromotionCalculator({ selectedOptions, onToggleOption, days, onDaysChange }) {
  const calc = useMemo(
    () => calculatePromotion(selectedOptions, days),
    [selectedOptions, days]
  );

  return (
    <section className={styles.calcBox} aria-labelledby="promo-calc-title">
      <h3 id="promo-calc-title" className={styles.title}>
        Калькулятор продвижения сбора (скидка 15% от 2 опций)
      </h3>

      {PROMOTION_OPTIONS.map((opt) => (
        <label key={opt.id} className={styles.optionItem}>
          <span className={styles.optionLeft}>
            <input
              type="checkbox"
              checked={selectedOptions.includes(opt.id)}
              onChange={() => onToggleOption(opt.id)}
            />
            <span>{opt.label}</span>
          </span>
          <strong>{formatCurrency(opt.pricePerDay)} / день</strong>
        </label>
      ))}

      <div className={styles.daysRow}>
        <label htmlFor="promo-days">Срок продвижения (дней, 1–30):</label>
        <input
          id="promo-days"
          type="number"
          min="1"
          max="30"
          value={days}
          onChange={(e) => onDaysChange(e.target.value)}
          className={styles.daysInput}
        />
      </div>

      <div className={styles.summary}>
        <div>Стоимость опций за {calc.days} дн.: {formatCurrency(calc.optionsTotal)}</div>
        {calc.discountPercent > 0 && (
          <div className={styles.discountRow}>
            Пакетная скидка ({calc.discountPercent}%): −{formatCurrency(calc.discountAmount)}
          </div>
        )}
        <div className={styles.totalRow}>
          <span>Итого к оплате продвижения:</span>
          <span>{formatCurrency(calc.finalTotal)}</span>
        </div>
      </div>
    </section>
  );
}
