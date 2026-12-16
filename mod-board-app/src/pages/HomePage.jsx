import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchAds } from '../api/client';
import { AdCard } from '../components/AdCard/AdCard';
import { FilterBar } from '../components/FilterBar/FilterBar';
import { Layout } from '../components/Layout/Layout';
import { EmptyState, ErrorState, Loader } from '../components/StatusView/StatusView';
import { useAdsContext } from '../context/AdsContext';
import { useDebounce } from '../hooks/useDebounce';
import { formatCurrency } from '../utils/formatters';
import { validatePriceRange } from '../utils/validators';
import styles from './HomePage.module.css';

export function HomePage() {
  const { ads, favoriteIds, toggleFavorite } = useAdsContext();

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const [fetchedAds, setFetchedAds] = useState([]);
  const [requestStatus, setRequestStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadTrigger, setReloadTrigger] = useState(0);

  const debouncedQuery = useDebounce(searchQuery, 300);

  useEffect(() => {
    const controller = new AbortController();
    setRequestStatus('loading');
    setErrorMessage('');

    fetchAds({ query: debouncedQuery, sourceAds: ads, signal: controller.signal })
      .then((data) => {
        setFetchedAds(data);
        setRequestStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setErrorMessage(err.message || 'Не удалось загрузить список модов.');
        setRequestStatus('error');
      });

    return () => {
      controller.abort();
    };
  }, [debouncedQuery, ads, reloadTrigger]);

  const categories = useMemo(() => {
    const unique = new Set(ads.map((item) => item.category));
    return Array.from(unique);
  }, [ads]);

  const rangeError = useMemo(
    () => validatePriceRange(minPrice, maxPrice),
    [minPrice, maxPrice]
  );

  const filteredAds = useMemo(() => {
    const list = fetchedAds.filter((ad) => {
      if (category !== 'all' && ad.category !== category) return false;
      if (status !== 'all' && ad.status !== status) return false;

      if (!rangeError) {
        if (minPrice !== '' && ad.price < Number(minPrice)) return false;
        if (maxPrice !== '' && ad.price > Number(maxPrice)) return false;
      }
      return true;
    });

    // Поднятые в топ заявки отображаются первыми
    return [...list].sort((a, b) => {
      const aTop = a.promotionOptions?.selected?.includes('top') ? 1 : 0;
      const bTop = b.promotionOptions?.selected?.includes('top') ? 1 : 0;
      return bTop - aTop;
    });
  }, [fetchedAds, category, status, minPrice, maxPrice, rangeError]);

  const totalBudget = useMemo(
    () => filteredAds.reduce((sum, item) => sum + Number(item.price || 0), 0),
    [filteredAds]
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setCategory('all');
    setStatus('all');
    setMinPrice('');
    setMaxPrice('');
  }, []);

  const sidebar = (
    <FilterBar
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      category={category}
      onCategoryChange={setCategory}
      categories={categories}
      status={status}
      onStatusChange={setStatus}
      minPrice={minPrice}
      onMinPriceChange={setMinPrice}
      maxPrice={maxPrice}
      onMaxPriceChange={setMaxPrice}
      rangeError={rangeError}
      onResetFilters={handleResetFilters}
    />
  );

  return (
    <Layout sidebarContent={sidebar}>
      <div className={styles.page}>
        <section className={styles.topBar}>
          <h1 className={styles.heading}>Сборы средств на разработку модов</h1>
          <div className={styles.stats}>
            <span>Найдено заявок: <strong>{filteredAds.length}</strong></span>
            <span>Общий бюджет выборки: <strong>{formatCurrency(totalBudget)}</strong></span>
          </div>
        </section>

        {requestStatus === 'loading' && <Loader />}

        {requestStatus === 'error' && (
          <ErrorState
            message={errorMessage}
            onRetry={() => setReloadTrigger((prev) => prev + 1)}
          />
        )}

        {requestStatus === 'success' && filteredAds.length === 0 && (
          <EmptyState />
        )}

        {requestStatus === 'success' && filteredAds.length > 0 && (
          <section className={styles.grid} aria-label="Список заявок на моды">
            {filteredAds.map((ad) => (
              <AdCard
                key={ad.id}
                ad={ad}
                isFavorite={favoriteIds.includes(ad.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </section>
        )}
      </div>
    </Layout>
  );
}
