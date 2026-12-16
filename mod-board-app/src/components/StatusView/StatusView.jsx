import styles from './StatusView.module.css';

export function Loader({ text = 'Загрузка заявок на моды...' }) {
  return (
    <div className={styles.box} role="status" aria-live="polite">
      <div className={styles.spinner} />
      <p>{text}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className={`${styles.box} ${styles.errorBox}`} role="alert">
      <strong>Ошибка загрузки данных</strong>
      <p>{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className={styles.retryBtn}>
          Повторить запрос
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'Ничего не найдено', description = 'Попробуйте изменить параметры поиска или фильтры.' }) {
  return (
    <div className={styles.box}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
