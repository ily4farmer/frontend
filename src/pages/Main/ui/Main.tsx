import { Link } from 'react-router';
import { type RouteIdKeys, RouteUrl } from '@/shared/routes';
import { navigationLabel } from '../constants';
import { useMainStore } from '../model';
import styles from './Main.module.css';

export const MainPage = () => {
  const { count, setCount } = useMainStore();

  return (
    <div className={styles.mainContent}>
      <h1>Main</h1>
      <div className={styles.mainCount}>
        <span>{count}</span>
        <button onClick={setCount}>add</button>
      </div>
      <div className={styles.mainLinkList}>
        {Object.keys(navigationLabel).map(el => (
          <Link to={RouteUrl[el as RouteIdKeys].slice(1)} key={el}>
            {navigationLabel[el]}
          </Link>
        ))}
        <Link to="auth">Авторизация</Link>
      </div>
    </div>
  );
};
