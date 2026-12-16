import { Link, NavLink } from 'react-router-dom';
import { useAdsContext } from '../../context/AdsContext';
import styles from './Layout.module.css';

export function Layout({ sidebarContent = null, children }) {
  const { favoriteIds, ads, resetDemoData } = useAdsContext();
  const ownCount = ads.filter((ad) => ad.isOwn).length;

  const getLinkClass = ({ isActive }) =>
    isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;

  return (
    <div className={sidebarContent ? styles.shell : `${styles.shell} ${styles.shellNoSidebar}`}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          <span>ModBoard</span>
          <span className={styles.brandBadge}>Краудфандинг модов</span>
        </Link>

        <nav className={styles.nav} aria-label="Основная навигация">
          <NavLink to="/" end className={getLinkClass}>
            Лента сборов
          </NavLink>
          <NavLink to="/create" className={getLinkClass}>
            + Подать заявку
          </NavLink>
          <NavLink to="/favorites" className={getLinkClass}>
            Избранное ({favoriteIds.length}) · Мои ({ownCount})
          </NavLink>
        </nav>
      </header>

      {sidebarContent && (
        <aside className={styles.sidebar} aria-label="Панель фильтров">
          {sidebarContent}
        </aside>
      )}

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <span>ModBoard — платформа заказов и сборов на игровые модификации</span>
        <button type="button" onClick={resetDemoData} className={styles.resetBtn}>
          Сбросить демо-данные
        </button>
      </footer>
    </div>
  );
}
