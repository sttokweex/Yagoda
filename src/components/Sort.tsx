import React from 'react';
import { useDispatch } from 'react-redux';

import { setSort } from '../redux/filter/slice';
import { Sort as SortType, SortPropertyEnum } from '../redux/filter/types';

type SortItem = {
  name: string;
  sortProperty: SortPropertyEnum;
};

type SortProps = {
  value: SortType;
};

export const sortList: SortItem[] = [
  { name: 'Популярные сначала', sortProperty: SortPropertyEnum.RATING_DESC },
  { name: 'Менее популярные', sortProperty: SortPropertyEnum.RATING_ASC },
  { name: 'Сначала дороже', sortProperty: SortPropertyEnum.PRICE_DESC },
  { name: 'Сначала дешевле', sortProperty: SortPropertyEnum.PRICE_ASC },
  { name: 'Название: Я — А', sortProperty: SortPropertyEnum.TITLE_DESC },
  { name: 'Название: А — Я', sortProperty: SortPropertyEnum.TITLE_ASC },
];

export const Sort: React.FC<SortProps> = React.memo(({ value }) => {
  const dispatch = useDispatch();
  return (
    <label className="sort">
      <span>Сортировка</span>
      <select
        value={value.sortProperty}
        onChange={(event) => {
          const selected = sortList.find(
            (item) => item.sortProperty === event.target.value,
          );
          if (selected) dispatch(setSort(selected));
        }}
      >
        {sortList.map((item) => (
          <option key={item.sortProperty} value={item.sortProperty}>
            {item.name}
          </option>
        ))}
      </select>
    </label>
  );
});
