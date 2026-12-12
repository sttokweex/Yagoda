import React from 'react';
import { Link } from 'react-router-dom';

import styles from './NotFoundBlock.module.scss';

export const NotFoundBlock: React.FC = () => {
  return (
    <div className={styles.root}>
      <span className={styles.mark} aria-hidden="true">
        404
      </span>
      <h1>Страница не найдена</h1>
      <p className={styles.description}>
        Возможно, адрес изменился или страница больше не существует.
      </p>
      <Link className={styles.homeLink} to="/">
        Вернуться на главную
      </Link>
    </div>
  );
};
