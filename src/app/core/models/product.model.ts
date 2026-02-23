export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  basePrice: number;
  discount: number;
  stockQuantity: number;
  storeId: number;
  categoryId: number;
  description?: string;
  image_url?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
}

export interface Store {
  id: number;
  name: string;
  slug: string;
  description?: string;
  contactEmail?: string;
}
