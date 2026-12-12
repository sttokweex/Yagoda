import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

import logoSvg from '../assets/img/logo.svg';
import { selectCart } from '../redux/cart/selectors';

const bookingUrl = 'https://n900730.yclients.com';

export const Header: React.FC = () => {
  const { items, totalPrice } = useSelector(selectCart);
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const totalCount = items.reduce((sum, item) => sum + item.count, 0);

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(items));
    } catch {
      // The cart remains usable for this visit when browser storage is unavailable.
    }
  }, [items]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button
          className="site-header__menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <Link
          className="site-header__brand"
          to="/"
          aria-label="Yagoda — главная"
        >
          <img src={logoSvg} alt="Yagoda" />
        </Link>

        <nav
          className="site-header__desktop-nav"
          aria-label="Основная навигация"
        >
          <Link to="/service-catalog">Услуги</Link>
          <Link to="/home">Магазин</Link>
          <Link to="/#about">О салоне</Link>
          <Link to="/#contacts">Контакты</Link>
        </nav>

        <div className="site-header__actions">
          <a
            className="site-header__booking"
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
          >
            Записаться <span aria-hidden="true">→</span>
          </a>
          <Link
            to="/cart"
            className="site-header__cart"
            aria-label={`Корзина: ${totalCount} товаров на сумму ${totalPrice} рублей`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 1.9-1.4L21 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            <span className="site-header__cart-price">{totalPrice} ₽</span>
            {totalCount > 0 && (
              <span className="site-header__cart-count">{totalCount}</span>
            )}
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div className="site-menu-layer">
          <button
            className="site-menu-layer__backdrop"
            type="button"
            aria-label="Закрыть меню"
            onClick={closeMenu}
          />
          <nav
            className="site-menu"
            id="site-navigation"
            aria-label="Навигация"
          >
            <div className="site-menu__top">
              <Link to="/" onClick={closeMenu} aria-label="Yagoda — главная">
                <img src={logoSvg} alt="Yagoda" />
              </Link>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Закрыть меню"
              >
                ×
              </button>
            </div>
            <Link to="/service-catalog" onClick={closeMenu}>
              Услуги
            </Link>
            <Link to="/home" onClick={closeMenu}>
              Магазин
            </Link>
            <Link to="/#about" onClick={closeMenu}>
              О салоне
            </Link>
            <Link to="/#contacts" onClick={closeMenu}>
              Контакты
            </Link>
            <a
              className="site-menu__booking"
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Записаться онлайн <span aria-hidden="true">→</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
