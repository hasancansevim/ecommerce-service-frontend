export interface Cart {
  id: number;
  userId: number;
  cartItems?: CartItem[];
}

export interface CartItem {
  id: number;
  cartId: number;
  productId: number;
  quantity: number;
  product?: Product;
}

import { Product } from './product.model';
