export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  stock: number;
}

export interface SaleItem {
  product: Product;
  initialStock: number;
  finalStock: number;
  price: number;
  amount: number;
}
