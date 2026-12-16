import { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_MOD_ADS } from '../api/client';

const ADS_STORAGE_KEY = 'modboard_ads_v1';
const FAVORITES_STORAGE_KEY = 'modboard_favorites_v1';

const AdsContext = createContext(null);

function loadAdsFromStorage() {
  try {
    const raw = localStorage.getItem(ADS_STORAGE_KEY);
    if (!raw) return INITIAL_MOD_ADS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_MOD_ADS;
  } catch {
    return INITIAL_MOD_ADS;
  }
}

function loadFavoritesFromStorage() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function AdsProvider({ children }) {
  const [ads, setAds] = useState(() => loadAdsFromStorage());
  const [favoriteIds, setFavoriteIds] = useState(() => loadFavoritesFromStorage());

  useEffect(() => {
    try {
      localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(ads));
    } catch {
      // Игнорируем ошибку переполнения хранилища
    }
  }, [ads]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Игнорируем ошибку переполнения хранилища
    }
  }, [favoriteIds]);

  const addAd = (newAdData) => {
    const created = {
      ...newAdData,
      id: `mod-${Date.now()}`,
      isOwn: true,
      image: newAdData.image?.trim() || '/placeholder.svg',
    };
    setAds((prev) => [created, ...prev]);
    return created;
  };

  const updateAd = (id, updatedFields) => {
    setAds((prev) =>
      prev.map((ad) =>
        ad.id === id
          ? {
              ...ad,
              ...updatedFields,
              image: updatedFields.image?.trim() || '/placeholder.svg',
            }
          : ad
      )
    );
  };

  const changeAdStatus = (id, nextStatus) => {
    setAds((prev) =>
      prev.map((ad) => (ad.id === id ? { ...ad, status: nextStatus } : ad))
    );
  };

  const deleteAd = (id) => {
    setAds((prev) => prev.filter((ad) => ad.id !== id));
    setFavoriteIds((prev) => prev.filter((favId) => favId !== id));
  };

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetDemoData = () => {
    localStorage.removeItem(ADS_STORAGE_KEY);
    localStorage.removeItem(FAVORITES_STORAGE_KEY);
    setAds(INITIAL_MOD_ADS);
    setFavoriteIds([]);
  };

  const value = {
    ads,
    favoriteIds,
    addAd,
    updateAd,
    changeAdStatus,
    deleteAd,
    toggleFavorite,
    resetDemoData,
  };

  return <AdsContext.Provider value={value}>{children}</AdsContext.Provider>;
}

export function useAdsContext() {
  const ctx = useContext(AdsContext);
  if (!ctx) {
    throw new Error('useAdsContext должен вызываться внутри AdsProvider');
  }
  return ctx;
}
