import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import {
  Categories,
  Pagination,
  ProductBlock,
  Skeleton,
  Sort,
} from '../components';
import {
  setCategoryId,
  setCurrentPage,
  setSearchValue,
} from '../redux/filter/slice';
import { selectFilter } from '../redux/filter/selectors';
import { selectProductData } from '../redux/product/selectors';
import { fetchProducts } from '../redux/product/asyncActions';
import { useAppDispatch } from '../redux/store';

const Home: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, status } = useSelector(selectProductData);
  const { categoryId, sort, currentPage, searchValue } =
    useSelector(selectFilter);

  const loadProducts = React.useCallback(() => {
    const sortBy = sort.sortProperty.replace('-', '');
    const order = sort.sortProperty.includes('-') ? 'asc' : 'desc';
    dispatch(
      fetchProducts({
        sortBy,
        order,
        category: categoryId > 0 ? String(categoryId) : '',
        search: searchValue.trim(),
        currentPage: String(currentPage),
      }),
    );
  }, [categoryId, currentPage, dispatch, searchValue, sort.sortProperty]);

  React.useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const onChangeCategory = (index: number) => {
    dispatch(setCategoryId(index));
    dispatch(setCurrentPage(1));
  };

  const onChangePage = (page: number) => {
    dispatch(setCurrentPage(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="shop-page">
      <div className="shop-page__intro">
        <nav className="page-breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span>Магазин</span>
        </nav>
        <p className="catalog-page__eyebrow">Yagoda · Уход</p>
        <h1>Магазин</h1>
        <p>Средства для ухода за собой и домашнего ритуала красоты.</p>
      </div>
      <div className="shop-toolbar">
        <label className="shop-search">
          <span className="visually-hidden">Поиск товаров</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            type="search"
            value={searchValue}
            onChange={(event) => {
              dispatch(setSearchValue(event.target.value));
              dispatch(setCurrentPage(1));
            }}
            placeholder="Найти средство"
          />
        </label>
        <Sort value={sort} />
      </div>
      <Categories value={categoryId} onChangeCategory={onChangeCategory} />
      <div className="shop-results" aria-live="polite">
        {status === 'error' ? (
          <div className="shop-state">
            <h2>Каталог временно недоступен</h2>
            <p>Не удалось загрузить товары. Попробуйте ещё раз.</p>
            <button
              type="button"
              className="landing-button"
              onClick={loadProducts}
            >
              Повторить
            </button>
          </div>
        ) : status === 'loading' ? (
          <div className="shop-grid">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} />
            ))}
          </div>
        ) : items.length ? (
          <div className="shop-grid">
            {items.map((product) => (
              <ProductBlock key={product.id} {...product} />
            ))}
          </div>
        ) : (
          <div className="shop-state">
            <h2>Ничего не нашлось</h2>
            <p>Попробуйте изменить запрос или выбрать другую категорию.</p>
          </div>
        )}
      </div>
      {status !== 'loading' && status !== 'error' && items.length > 0 && (
        <Pagination currentPage={currentPage} onChangePage={onChangePage} />
      )}
    </main>
  );
};

export default Home;
