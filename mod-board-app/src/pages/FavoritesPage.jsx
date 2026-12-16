import { useMemo, useState } from 'react';
import { AdCard } from '../components/AdCard/AdCard';
import { Layout } from '../components/Layout/Layout';
import { EmptyState } from '../components/StatusView/StatusView';
import { useAdsContext } from '../context/AdsContext';
import styles from './FavoritesPage.module.css';

export function FavoritesPage() {
  const { ads, favoriteIds, toggleFavorite } = useAdsContext();
  const [activeTab, setActiveTab] = useState('favorites');

  const favoriteAds = useMemo(
    () => ads.filter((ad) => favoriteIds.includes(ad.id)),
    [ads, favoriteIds]
  );

  const ownAds = useMemo(
    () => ads.filter((ad) => ad.isOwn),
    [ads]
  );

  const displayedList = activeTab === 'favorites' ? favoriteAds : ownAds;

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.tabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'favorites'}
            onClick={() => setActiveTab('favorites')}
            className={activeTab === 'favorites' ? `${styles.tabBtn} ${styles.tabBtnActive}` : styles.tabBtn}
          >
            Отслеживаемое (Избранное: {favoriteAds.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'own'}
            onClick={() => setActiveTab('own')}
            className={activeTab === 'own' ? `${styles.tabBtn} ${styles.tabBtnActive}` : styles.tabBtn}
          >
            Мои заявки на моды ({ownAds.length})
          </button>
        </div>

        {displayedList.length === 0 ? (
          <EmptyState
            title={activeTab === 'favorites' ? 'Список избранного пуст' : 'У вас пока нет собственных заявок'}
            description={
              activeTab === 'favorites'
                ? 'Нажмите значок сердечка на любой карточке мода в общей ленте.'
                : 'Перейдите во вкладку «+ Подать заявку», чтобы создать сбор на свой мод.'
            }
          />
        ) : (
          <section className={styles.grid}>
            {displayedList.map((ad) => (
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
