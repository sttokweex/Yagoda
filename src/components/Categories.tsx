import React from 'react';

type CategoriesProps = {
  value: number;
  onChangeCategory: (idx: number) => void;
};

const categories = ['Все', 'Для рук и ногтей', 'Для лица', 'Для волос'];

export const Categories: React.FC<CategoriesProps> = React.memo(
  ({ value, onChangeCategory }) => {
    return (
      <nav className="categories" aria-label="Категории товаров">
        <ul>
          {categories.map((categoryName, i) => (
            <li key={categoryName}>
              <button
                type="button"
                onClick={() => onChangeCategory(i)}
                className={value === i ? 'active' : ''}
                aria-pressed={value === i}
              >
                {categoryName}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    );
  },
);
