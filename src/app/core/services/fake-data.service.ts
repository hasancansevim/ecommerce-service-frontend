import { Injectable } from '@angular/core';
import { Product, Category, Store } from '../models/product.model';
import { Order, OrderItem, OrderStatus } from '../models/order.model';
import { Cart, CartItem } from '../models/cart.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class FakeDataService {
  private products: Product[] = [
    {
      id: 1,
      name: 'MacBook Pro 16" M3 Max',
      slug: 'macbook-pro-16-m3-max',
      price: 3999,
      basePrice: 3999,
      discount: 0,
      stockQuantity: 15,
      storeId: 1,
      categoryId: 1,
      description: 'Powerful laptop for professionals with M3 Max chip',
      image_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    },
    {
      id: 2,
      name: 'iPhone 15 Pro Max',
      slug: 'iphone-15-pro-max',
      price: 1199,
      basePrice: 1299,
      discount: 100,
      stockQuantity: 50,
      storeId: 1,
      categoryId: 2,
      description: 'Latest iPhone with titanium design and A17 Pro chip',
      image_url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800',
    },
    {
      id: 3,
      name: 'Sony WH-1000XM5 Headphones',
      slug: 'sony-wh-1000xm5-headphones',
      price: 399,
      basePrice: 399,
      discount: 0,
      stockQuantity: 30,
      storeId: 2,
      categoryId: 3,
      description: 'Premium noise-cancelling wireless headphones',
      image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    },
    {
      id: 4,
      name: 'Samsung 55" QLED 4K TV',
      slug: 'samsung-55-qled-4k-tv',
      price: 1299,
      basePrice: 1499,
      discount: 200,
      stockQuantity: 20,
      storeId: 2,
      categoryId: 4,
      description: 'Crystal clear 4K QLED display with smart features',
      image_url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
    },
    {
      id: 5,
      name: 'Nike Air Max 270',
      slug: 'nike-air-max-270',
      price: 150,
      basePrice: 150,
      discount: 0,
      stockQuantity: 100,
      storeId: 3,
      categoryId: 5,
      description: 'Comfortable running shoes with air cushioning',
      image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
    },
    {
      id: 6,
      name: 'Canon EOS R5 Camera',
      slug: 'canon-eos-r5-camera',
      price: 3899,
      basePrice: 3999,
      discount: 100,
      stockQuantity: 10,
      storeId: 3,
      categoryId: 6,
      description: 'Professional mirrorless camera with 45MP sensor',
      image_url: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800',
    },
    {
      id: 7,
      name: 'Dell XPS 15 Laptop',
      slug: 'dell-xps-15-laptop',
      price: 1999,
      basePrice: 2199,
      discount: 200,
      stockQuantity: 25,
      storeId: 1,
      categoryId: 1,
      description: 'Premium Windows laptop with OLED display',
      image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    },
    {
      id: 8,
      name: 'Apple Watch Series 9',
      slug: 'apple-watch-series-9',
      price: 399,
      basePrice: 429,
      discount: 30,
      stockQuantity: 60,
      storeId: 1,
      categoryId: 7,
      description: 'Latest smartwatch with advanced health features',
      image_url: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800',
    },
  ];

  private categories: Category[] = [
    { id: 1, name: 'Laptops', description: 'High-performance laptops', isActive: true },
    { id: 2, name: 'Smartphones', description: 'Latest mobile devices', isActive: true },
    { id: 3, name: 'Audio', description: 'Headphones and speakers', isActive: true },
    { id: 4, name: 'TVs', description: 'Smart TVs and displays', isActive: true },
    { id: 5, name: 'Shoes', description: 'Footwear for all occasions', isActive: true },
    { id: 6, name: 'Cameras', description: 'Professional photography equipment', isActive: true },
    { id: 7, name: 'Wearables', description: 'Smartwatches and fitness trackers', isActive: true },
  ];

  private stores: Store[] = [
    {
      id: 1,
      name: 'TechStore',
      slug: 'techstore',
      description: 'Premium tech products',
      contactEmail: 'info@techstore.com',
    },
    {
      id: 2,
      name: 'ElectroHub',
      slug: 'electrohub',
      description: 'Electronics and gadgets',
      contactEmail: 'support@electrohub.com',
    },
    {
      id: 3,
      name: 'GlobalShop',
      slug: 'globalshop',
      description: 'Everything you need',
      contactEmail: 'hello@globalshop.com',
    },
  ];

  private currentUser: User | null = null;
  private cart: Cart | null = null;
  private orders: Order[] = [];

  getProducts(): Product[] {
    return [...this.products];
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  getProductsByCategory(categoryId: number): Product[] {
    return this.products.filter((p) => p.categoryId === categoryId);
  }

  searchProducts(query: string): Product[] {
    const lowerQuery = query.toLowerCase();
    return this.products.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description?.toLowerCase().includes(lowerQuery) ||
        p.slug.toLowerCase().includes(lowerQuery),
    );
  }

  getCategories(): Category[] {
    return [...this.categories];
  }

  getCategoryById(id: number): Category | undefined {
    return this.categories.find((c) => c.id === id);
  }

  getStores(): Store[] {
    return [...this.stores];
  }

  getStoreById(id: number): Store | undefined {
    return this.stores.find((s) => s.id === id);
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  setCurrentUser(user: User | null): void {
    this.currentUser = user;
    if (user) {
      this.cart = { id: 1, userId: user.id, cartItems: [] };
    } else {
      this.cart = null;
    }
  }

  getCart(): Cart | null {
    return this.cart;
  }

  addToCart(productId: number, quantity: number = 1): void {
    if (!this.cart) {
      return;
    }

    const product = this.getProductById(productId);
    if (!product) {
      return;
    }

    if (!this.cart.cartItems) {
      this.cart.cartItems = [];
    }

    const existingItem = this.cart.cartItems.find((item) => item.productId === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.cartItems.push({
        id: Date.now(),
        cartId: this.cart.id,
        productId: productId,
        quantity: quantity,
        product: product,
      });
    }
  }

  removeFromCart(productId: number): void {
    if (!this.cart?.cartItems) {
      return;
    }
    this.cart.cartItems = this.cart.cartItems.filter((item) => item.productId !== productId);
  }

  updateCartItemQuantity(productId: number, quantity: number): void {
    if (!this.cart?.cartItems) {
      return;
    }
    const item = this.cart.cartItems.find((item) => item.productId === productId);
    if (item) {
      item.quantity = quantity;
    }
  }

  clearCart(): void {
    if (this.cart) {
      this.cart.cartItems = [];
    }
  }

  getCartTotal(): number {
    if (!this.cart?.cartItems) {
      return 0;
    }
    return this.cart.cartItems.reduce((total, item) => {
      const product = item.product || this.getProductById(item.productId);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  }

  getCartItemCount(): number {
    if (!this.cart?.cartItems) {
      return 0;
    }
    return this.cart.cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  createOrder(): Order | null {
    if (!this.cart?.cartItems || this.cart.cartItems.length === 0 || !this.currentUser) {
      return null;
    }

    const order: Order = {
      id: Date.now(),
      userId: this.currentUser.id,
      totalPrice: this.getCartTotal(),
      status: OrderStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
      orderItems: this.cart.cartItems.map((item) => ({
        id: Date.now() + item.id,
        orderId: Date.now(),
        productId: item.productId,
        quantity: item.quantity,
        price: item.product?.price || 0,
        product: item.product,
      })),
    };

    this.orders.push(order);
    this.clearCart();
    return order;
  }

  getOrders(): Order[] {
    return [...this.orders];
  }

  getOrderById(id: number): Order | undefined {
    return this.orders.find((o) => o.id === id);
  }
}
