import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess: React.FC = () => {
  return (
    <main className="order-success-page">
      <div className="order-success">
        <span className="order-success__mark" aria-hidden="true">
          ✓
        </span>
        <p className="catalog-page__eyebrow">Yagoda · Магазин</p>
        <h1 className="order-success__title">Заказ оформлен</h1>
        <p className="order-success__message">
          Спасибо! Мы получили ваш заказ и скоро свяжемся с вами.
        </p>
        <Link className="landing-button" to="/home">
          Вернуться в магазин <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
};

export default OrderSuccess;
