import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { fetchAdById } from '../api/client';
import { Layout } from '../components/Layout/Layout';
import { ErrorState, Loader } from '../components/StatusView/StatusView';
import { useAdsContext } from '../context/AdsContext';
import { formatCurrency, formatStatus } from '../utils/formatters';
import styles from './DetailsPage.module.css';

export function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { ads, favoriteIds, toggleFavorite, changeAdStatus, deleteAd } = useAdsContext();

  const [ad, setAd] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setErrorMsg('');

    fetchAdById(id, { sourceAds: ads, signal: controller.signal })
      .then((data) => {
        setAd(data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setErrorMsg(err.message || 'Заявка не найдена.');
        setStatus('error');
      });

    return () => {
      controller.abort();
    };
  }, [id, ads]);

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate('/');
    }
  };

  const handleDelete = () => {
    deleteAd(ad.id);
    navigate('/favorites');
  };

  const isFavorite = ad ? favoriteIds.includes(ad.id) : false;

  return (
    <Layout>
      <div className={styles.container}>
        <button type="button" onClick={handleBack} className={styles.backBtn}>
          ← Назад к списку
        </button>

        {status === 'loading' && <Loader text="Загрузка карточки мода..." />}

        {status === 'error' && (
          <ErrorState message={errorMsg} onRetry={() => navigate('/')} />
        )}

        {status === 'success' && ad && (
          <article className={styles.content}>
            <div className={styles.media}>
              <img
                src={ad.image || '/placeholder.svg'}
                alt={ad.title}
                className={styles.image}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/placeholder.svg';
                }}
              />
            </div>

            <div className={styles.info}>
              <div className={styles.metaRow}>
                <span>Игра: <strong>{ad.category}</strong></span>
                <span>·</span>
                <span>Движок: <strong>{ad.city}</strong></span>
                <span>·</span>
                <span>Статус: <strong>{formatStatus(ad.status)}</strong></span>
              </div>

              <h1 className={styles.title}>{ad.title}</h1>
              <div className={styles.price}>Цель сбора: {formatCurrency(ad.price)}</div>
              <p className={styles.description}>{ad.description}</p>

              <div className={styles.controls}>
                <button
                  type="button"
                  onClick={() => toggleFavorite(ad.id)}
                  className={styles.primaryBtn}
                >
                  {isFavorite ? '♥ В избранном (убрать)' : '♡ Добавить в избранное'}
                </button>

                {ad.isOwn && (
                  <>
                    <select
                      aria-label="Сменить статус сбора"
                      value={ad.status}
                      onChange={(e) => changeAdStatus(ad.id, e.target.value)}
                      className={styles.statusSelect}
                    >
                      <option value="active">Сбор открыт</option>
                      <option value="reserved">В разработке (резерв)</option>
                      <option value="archived">Сбор закрыт (архив)</option>
                    </select>

                    <Link to={`/create?edit=${ad.id}`} className={styles.primaryBtn}>
                      Редактировать
                    </Link>

                    <button type="button" onClick={handleDelete} className={styles.dangerBtn}>
                      Удалить заявку
                    </button>
                  </>
                )}
              </div>
            </div>
          </article>
        )}
      </div>
    </Layout>
  );
}
