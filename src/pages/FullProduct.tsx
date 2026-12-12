import React from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { addItem } from '../redux/cart/slice';
import { selectCartItemById } from '../redux/cart/selectors';
import { useAppDispatch } from '../redux/store';

interface Product {
  id: string;
  imageUrl: string;
  title: string;
  price: number;
}

const FullProduct: React.FC = () => {
  const [product, setProduct] = React.useState<Product | null>(null);
  const [error, setError] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const cartItem = useSelector(selectCartItemById(id ?? ''));

  React.useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      setLoading(true);
      setError(false);
      try {
        const { data } = await axios.get<Product>(
          `https://664cc7fbede9a2b556519a1f.mockapi.io/items/${id}`,
        );
        if (active) setProduct(data);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading)
    return (
      <div className="product-page page-loader" role="status">
        Загружаем товар…
      </div>
    );
  if (error || !product) {
    return (
      <main className="product-page">
        <div>
          <Link className="product-page__back" to="/home">
            ← Вернуться в магазин
          </Link>
          <h1>Не удалось найти товар</h1>
          <p>Попробуйте выбрать товар из каталога.</p>
          <Link className="landing-button" to="/home">
            Открыть магазин
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="product-page">
      <img
        className="product-page__image"
        src={product.imageUrl}
        alt={product.title}
      />
      <div>
        <Link className="product-page__back" to="/home">
          ← Вернуться в магазин
        </Link>
        <p className="catalog-page__eyebrow">Yagoda · Магазин</p>
        <h1>{product.title}</h1>
        <p className="product-page__price">
          {product.price.toLocaleString('ru-RU')} ₽
        </p>
        <div className="product-page__actions">
          <button
            className="landing-button"
            type="button"
            onClick={() =>
              dispatch(
                addItem({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  imageUrl: product.imageUrl,
                  count: 0,
                }),
              )
            }
          >
            {cartItem
              ? `Добавить ещё · ${cartItem.count} в корзине`
              : 'Добавить в корзину'}
          </button>
          {cartItem && (
            <Link className="landing-text-link" to="/cart">
              Перейти в корзину <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </main>
  );
};

export default FullProduct;
