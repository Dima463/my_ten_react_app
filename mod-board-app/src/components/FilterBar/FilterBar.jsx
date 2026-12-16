import styles from './FilterBar.module.css';

export function FilterBar({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  status,
  onStatusChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  rangeError,
  onResetFilters,
}) {
  return (
    <section className={styles.panel} aria-labelledby="filters-title">
      <h2 id="filters-title" className={styles.heading}>Поиск и фильтры</h2>

      <div className={styles.field}>
        <label htmlFor="mod-search" className={styles.label}>Поиск мода или движка</label>
        <input
          id="mod-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Например: Cyberpunk, озвучка..."
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="mod-category" className={styles.label}>Игра / Категория</label>
        <select
          id="mod-category"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className={styles.select}
        >
          <option value="all">Все игры</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="mod-status" className={styles.label}>Статус сбора</label>
        <select
          id="mod-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className={styles.select}
        >
          <option value="all">Все статусы</option>
          <option value="active">Сбор открыт</option>
          <option value="reserved">В разработке (резерв)</option>
          <option value="archived">Сбор закрыт (архив)</option>
        </select>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Бюджет сбора (₽)</span>
        <div className={styles.rangeRow}>
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            placeholder="От"
            aria-label="Минимальный бюджет"
            aria-invalid={Boolean(rangeError)}
            className={styles.input}
          />
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            placeholder="До"
            aria-label="Максимальный бюджет"
            aria-invalid={Boolean(rangeError)}
            className={styles.input}
          />
        </div>
        {rangeError && (
          <p className={styles.rangeError} role="alert">{rangeError}</p>
        )}
      </div>

      <button type="button" onClick={onResetFilters} className={styles.clearBtn}>
        Сбросить фильтры
      </button>
    </section>
  );
}
