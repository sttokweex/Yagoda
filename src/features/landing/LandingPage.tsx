import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import heroImage from '../../assets/img/slider.svg';
import manicureImage from '../../assets/img/catalogImage1.svg';
import hairImage from '../../assets/img/catalogImage2.svg';
import makeupImage from '../../assets/img/catalogImage3.svg';
import browsImage from '../../assets/img/catalogImage4.svg';
import master1 from '../../assets/img/master1.svg';
import master2 from '../../assets/img/master2.svg';
import master3 from '../../assets/img/master3.svg';
import master4 from '../../assets/img/master4.svg';
import './landing.scss';

const bookingUrl = 'https://n900730.yclients.com';

const services = [
  { title: 'Маникюр', image: manicureImage, href: '/service-catalog/manicure' },
  { title: 'Волосы', image: hairImage, href: bookingUrl },
  { title: 'Ресницы и макияж', image: makeupImage, href: bookingUrl },
  { title: 'Брови', image: browsImage, href: bookingUrl },
];

const masters = [
  { name: 'Людмила', role: 'Мастер маникюра', image: master1 },
  { name: 'Елена', role: 'Парикмахер-колорист', image: master2 },
  { name: 'Вероника', role: 'Лешмейкер', image: master3 },
  { name: 'Алина', role: 'Бровист', image: master4 },
];

function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="landing-heading">
      <span className="landing-heading__eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="landing-hero" aria-labelledby="landing-title">
      <img
        className="landing-hero__art"
        src={heroImage}
        alt="Интерьер и атмосфера салона Yagoda"
      />
      <div className="landing-hero__copy">
        <p className="landing-hero__eyebrow">Салон красоты · Новосибирск</p>
        <h1 id="landing-title">Ваше время для себя</h1>
        <p className="landing-hero__description">
          Маникюр, уход и внимание к деталям — в спокойной атмосфере Yagoda.
        </p>
        <a
          className="landing-button landing-button--light"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
        >
          Выбрать время <span aria-hidden="true">→</span>
        </a>
      </div>
      <a className="landing-hero__scroll" href="#services">
        Смотреть услуги <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      className="landing-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="landing-section__top">
        <SectionHeading
          eyebrow="Забота о себе"
          title="Услуги салона"
          id="services-title"
        />
        <Link className="landing-text-link" to="/service-catalog">
          Все услуги <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="landing-services">
        {services.map((service, index) => {
          const isInternal = service.href.startsWith('/');
          const card = (
            <>
              <span className="landing-service__number">0{index + 1}</span>
              <img src={service.image} alt="" loading="lazy" />
              <span className="landing-service__title">{service.title}</span>
              <span className="landing-service__arrow" aria-hidden="true">
                →
              </span>
            </>
          );

          return isInternal ? (
            <Link
              className="landing-service"
              key={service.title}
              to={service.href}
            >
              {card}
            </Link>
          ) : (
            <a
              className="landing-service"
              key={service.title}
              href={service.href}
              target="_blank"
              rel="noreferrer"
            >
              {card}
            </a>
          );
        })}
      </div>
      <p className="landing-section__note">
        Записаться на услугу можно онлайн — выберите удобное время.
      </p>
    </section>
  );
}

function StorySection() {
  return (
    <section className="landing-story" id="about">
      <div className="landing-story__mark" aria-hidden="true">
        Y
      </div>
      <div className="landing-story__copy">
        <span className="landing-heading__eyebrow">Yagoda · Новосибирск</span>
        <h2>Красота начинается с заботы</h2>
        <p>
          Профессиональные мастера, уютная атмосфера и бережное отношение к
          вашему времени.
        </p>
        <a
          className="landing-text-link"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
        >
          Записаться онлайн <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section
      className="landing-section landing-team"
      aria-labelledby="team-title"
    >
      <div className="landing-section__top">
        <SectionHeading
          eyebrow="Знакомьтесь"
          title="Мастера Yagoda"
          id="team-title"
        />
        <a
          className="landing-text-link"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
        >
          Записаться к мастеру <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="landing-team__grid">
        {masters.map((master) => (
          <article className="landing-master" key={master.name}>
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
  );
}

function ContactSection() {
  return (
    <section
      className="landing-contact"
      id="contacts"
      aria-labelledby="contacts-title"
    >
      <div className="landing-contact__details">
        <SectionHeading eyebrow="Будем рады видеть вас" title="Как нас найти" />
        <dl>
          <div>
            <dt>Адрес</dt>
            <dd>г. Новосибирск, ул. Ошанина, д. 3</dd>
          </div>
          <div>
            <dt>Телефон</dt>
            <dd>
              <a href="tel:+79232232225">+7 923 223-22-25</a>
            </dd>
          </div>
          <div>
            <dt>Каждый день</dt>
            <dd>10:00–20:00</dd>
          </div>
        </dl>
        <a
          className="landing-button"
          href="https://2gis.ru/novosibirsk/geo/70000001069879080"
          target="_blank"
          rel="noreferrer"
        >
          Построить маршрут <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="landing-contact__map">
        <iframe
          title="Карта: салон Yagoda на улице Ошанина, 3 в Новосибирске"
          src="https://yandex.com/map-widget/v1/?um=constructor%3Ac5922b62b081c15152fe6985b7922f443f64bf9a13424d17a57feafd6edf5ebd&amp;source=constructor"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

const LandingPage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.querySelector(hash);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <main className="landing-page">
      <HeroSection />
      <ServicesSection />
      <StorySection />
      <TeamSection />
      <ContactSection />
    </main>
  );
};

export default LandingPage;
