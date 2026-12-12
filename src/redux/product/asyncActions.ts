import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Product, SearchProductParams } from './types';

export const fetchProducts = createAsyncThunk<Product[], SearchProductParams>(
  'product/fetchProductsStatus',
  async (params) => {
    const { sortBy, order, category, search, currentPage } = params;
    const { data } = await axios.get<Product[]>(
      `https://664cc7fbede9a2b556519a1f.mockapi.io/items`,
      {
        params: {
          page: currentPage,
          limit: 12,
          sortBy,
          order,
          ...(category && { category }),
          ...(search && { search }),
        },
      },
    );

    return data;
  },
);
