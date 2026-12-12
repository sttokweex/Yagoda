import React from 'react';
import { Link } from 'react-router-dom';
import logoSvg from '../assets/img/logo.svg';

const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="site-footer__main">
      <div className="site-footer__brand-block">
        <Link to="/" aria-label="Yagoda — на главную">
          <img src={logoSvg} alt="Yagoda" />
        </Link>
        <p>Пространство красоты в Новосибирске</p>
      </div>
      <nav className="site-footer__nav" aria-label="Ссылки в подвале">
        <Link to="/service-catalog">Услуги</Link>
        <Link to="/home">Магазин</Link>
        <Link to="/#about">О салоне</Link>
        <Link to="/#contacts">Контакты</Link>
      </nav>
      <div className="site-footer__contact">
        <span>Мы на связи</span>
        <a href="tel:+79232232225">+7 923 223-22-25</a>
        <p>Ежедневно, 10:00–20:00</p>
      </div>
      <a
        className="site-footer__booking"
        href="https://n900730.yclients.com"
        target="_blank"
        rel="noreferrer"
      >
        Онлайн-запись <span aria-hidden="true">→</span>
      </a>
    </div>
    <div className="site-footer__bottom">
      <span>© Yagoda · Новосибирск</span>
      <a
        href="https://2gis.ru/novosibirsk/geo/70000001069879080"
        target="_blank"
        rel="noreferrer"
      >
        Открыть на карте →
      </a>
    </div>
  </footer>
);

export default Footer;
