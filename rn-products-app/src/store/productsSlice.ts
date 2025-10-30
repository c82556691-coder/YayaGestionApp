import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../models/product';

interface ProductsState {
  products: Product[];
}

const initialState: ProductsState = {
  products: [],
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct(state, action: PayloadAction<Product>) {
      state.products.push(action.payload);
    },
    removeProduct(state, action: PayloadAction<number>) {
      state.products = state.products.filter(product => product.id !== action.payload);
    },
    listProducts(state) {
      return state.products;
    },
  },
});

export const { addProduct, removeProduct, listProducts } = productsSlice.actions;

export default productsSlice.reducer;