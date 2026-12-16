import { Link, useLocation } from 'react-router-dom';
import { formatCurrency, formatStatus } from '../../utils/formatters';
import styles from './AdCard.module.css';

export function AdCard({ ad, isFavorite, onToggleFavorite }) {
  const location = useLocation();
  const promo = ad.promotionOptions?.selected || [];
  const isHighlighted = promo.includes('highlight');
  const isVip = promo.includes('vip');

  const statusClass =
    ad.status === 'active'
      ? styles.statusActive
      : ad.status === 'reserved'
        ? styles.statusReserved
        : styles.statusArchived;

  return (
    <article className={isHighlighted ? `${styles.card} ${styles.cardHighlighted}` : styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={ad.image || '/placeholder.svg'}
          alt={ad.title}
          className={styles.image}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/placeholder.svg';
          }}
        />
        <div className={styles.badges}>
          {isVip && <span className={styles.badgeVip}>VIP</span>}
          {ad.isOwn && <span className={styles.badgeOwn}>Моя заявка</span>}
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{ad.category} · {ad.city}</span>
          <span className={`${styles.statusBadge} ${statusClass}`}>
            {formatStatus(ad.status)}
          </span>
        </div>

        <h3 className={styles.title}>
          <Link to={`/ad/${ad.id}`} state={{ from: location.pathname }} className={styles.titleLink}>
            {ad.title}
          </Link>
        </h3>

        <p className={styles.desc}>{ad.description}</p>

        <div className={styles.footer}>
          <span className={styles.price}>{formatCurrency(ad.price)}</span>
          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => onToggleFavorite(ad.id)}
              className={isFavorite ? `${styles.favBtn} ${styles.favBtnActive}` : styles.favBtn}
              aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
              title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
            >
              {isFavorite ? '♥' : '♡'}
            </button>
            <Link to={`/ad/${ad.id}`} state={{ from: location.pathname }} className={styles.detailsBtn}>
              Открыть
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
