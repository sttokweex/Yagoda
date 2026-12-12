import React from 'react';
import { Link } from 'react-router-dom';

import manicureImage from '../assets/img/catalogImage1.svg';
import browsImage from '../assets/img/catalogImage2.svg';
import hairImage from '../assets/img/catalogImage3.svg';
import makeupImage from '../assets/img/catalogImage4.svg';
import barberImage from '../assets/img/IMG_3661.png';
import lashesImage from '../assets/img/IMG_3662.png';

const bookingUrl = 'https://n900730.yclients.com';

const services = [
  {
    title: 'Маникюр',
    image: manicureImage,
    detail: 'Прайс-лист и работы мастеров',
    href: '/service-catalog/manicure',
    internal: true,
  },
  {
    title: 'Брови',
    image: browsImage,
    detail: 'Подобрать время для записи',
    href: bookingUrl,
  },
  {
    title: 'Парикмахерский зал',
    image: hairImage,
    detail: 'Подобрать время для записи',
    href: bookingUrl,
  },
  {
    title: 'Макияж',
    image: makeupImage,
    detail: 'Подобрать время для записи',
    href: bookingUrl,
  },
  {
    title: 'Барбер',
    image: barberImage,
    detail: 'Подобрать время для записи',
    href: bookingUrl,
  },
  {
    title: 'Ресницы',
    image: lashesImage,
    detail: 'Подобрать время для записи',
    href: bookingUrl,
  },
];

const ServiceCatalog: React.FC = () => (
  <main className="catalog-page">
    <div className="catalog-page__intro">
      <nav className="page-breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span aria-hidden="true">/</span>
        <span>Услуги</span>
      </nav>
      <p className="catalog-page__eyebrow">Yagoda · Новосибирск</p>
      <h1>Услуги салона</h1>
      <p className="catalog-page__lead">
        Выберите направление и найдите удобное время для визита.
      </p>
    </div>
    <div className="service-grid">
      {services.map((service, index) => {
        const content = (
          <>
            <div className="service-card__image">
              <img src={service.image} alt="" loading="lazy" />
            </div>
            <div className="service-card__copy">
              <span className="service-card__number">0{index + 1}</span>
              <h2>{service.title}</h2>
              <span className="service-card__detail">
                {service.detail} <span aria-hidden="true">→</span>
              </span>
            </div>
          </>
        );

        return service.internal ? (
          <Link className="service-card" key={service.title} to={service.href}>
            {content}
          </Link>
        ) : (
          <a
            className="service-card"
            key={service.title}
            href={service.href}
            target="_blank"
            rel="noreferrer"
          >
            {content}
          </a>
        );
      })}
    </div>
    <p className="catalog-page__footnote">
      Онлайн-запись откроется в системе Yclients.
    </p>
  </main>
);

export default ServiceCatalog;
