import React from 'react';
import { Link } from 'react-router-dom';

import manicure1 from '../assets/img/manicure1.svg';
import manicure2 from '../assets/img/manicure2.svg';
import manicure3 from '../assets/img/manicure3.svg';
import master1 from '../assets/img/master1.svg';
import master3 from '../assets/img/master3.svg';
import master4 from '../assets/img/master4.svg';

const bookingUrl = 'https://n900730.yclients.com';

const priceList = [
  ['Комбинированный маникюр', '900 ₽ / 1 100 ₽'],
  [
    'Комбинированный маникюр с укреплением базой или гелем',
    '1 200 ₽ / 1 400 ₽',
  ],
  ['Комбинированный маникюр с покрытием', '1 600 ₽ / 1 800 ₽'],
  ['Снятие чужой работы', '200 ₽ / 300 ₽'],
  ['Ремонт 1 ногтя', '50 ₽ / 100 ₽'],
  ['Френч', '400 ₽ / 600 ₽'],
  ['Дизайн', 'от 25 ₽ / 50 ₽'],
  ['Парафинотерапия', '400 ₽ / 400 ₽'],
];

const gallery = [manicure1, manicure2, manicure3];
const masters = [
  { name: 'Людмила', role: 'Мастер маникюра', image: master1 },
  { name: 'Вероника', role: 'Мастер маникюра', image: master3 },
  { name: 'Алина', role: 'Топ-мастер маникюра', image: master4 },
];

const Manicure: React.FC = () => (
  <main className="manicure-page">
    <nav className="page-breadcrumbs" aria-label="Хлебные крошки">
      <Link to="/">Главная</Link>
      <span aria-hidden="true">/</span>
      <Link to="/service-catalog">Услуги</Link>
      <span aria-hidden="true">/</span>
      <span>Маникюр</span>
    </nav>

    <p className="manicure-page__eyebrow">Yagoda · Услуги</p>
    <h1>Маникюр</h1>

    <section
      className="manicure-page__section"
      aria-labelledby="manicure-price-title"
    >
      <h2 id="manicure-price-title">Прайс-лист</h2>
      <div className="manicure-price-wrap">
        <table className="manicure-price">
          <thead>
            <tr>
              <th scope="col">Услуга</th>
              <th scope="col">Мастер / топ-мастер</th>
            </tr>
          </thead>
          <tbody>
            {priceList.map(([service, price]) => (
              <tr key={service}>
                <td>{service}</td>
                <td>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section
      className="manicure-page__section"
      aria-labelledby="manicure-gallery-title"
    >
      <h2 id="manicure-gallery-title">Работы мастеров</h2>
      <div className="manicure-gallery">
        {gallery.map((image, index) => (
          <img
            key={`${image}-${index}`}
            src={image}
            alt={`Пример работы мастера ${index + 1}`}
            loading="lazy"
          />
        ))}
      </div>
    </section>

    <section
      className="manicure-page__section"
      aria-labelledby="manicure-masters-title"
    >
      <h2 id="manicure-masters-title">Мастера</h2>
      <div className="manicure-masters">
        {masters.map((master) => (
          <article className="manicure-master" key={master.name}>
            <img
              src={master.image}
              alt={`${master.name}, ${master.role}`}
              loading="lazy"
            />
            <h3>{master.name}</h3>
            <p>{master.role}</p>
          </article>
        ))}
      </div>
    </section>

    <section
      className="manicure-page__section manicure-booking"
      aria-label="Онлайн-запись"
    >
      <p>Выберите удобное время для визита.</p>
      <a href={bookingUrl} target="_blank" rel="noreferrer">
        Записаться онлайн <span aria-hidden="true">→</span>
      </a>
    </section>
  </main>
);

export default Manicure;
