import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <Layout>
      <div className={styles.box}>
        <p className={styles.code}>404</p>
        <h1>Страница не найдена</h1>
        <p>Запрошенный маршрут не существует или заявка была удалена.</p>
        <Link to="/" className={styles.link}>
          Вернуться на главную
        </Link>
      </div>
    </Layout>
  );
}
