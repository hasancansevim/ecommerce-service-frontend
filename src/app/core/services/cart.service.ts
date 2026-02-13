import { Injectable, signal } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { FakeDataService } from './fake-data.service';
import { Cart, CartItem } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItemCount = signal<number>(0);
  cartTotal = signal<number>(0);

  constructor(private fakeData: FakeDataService) {
    this.updateCartSignals();
  }

  getCart(): Observable<Cart | null> {
    const cart = this.fakeData.getCart();
    this.updateCartSignals();
    return of(cart).pipe(delay(200));
  }

  addToCart(productId: number, quantity: number = 1): Observable<void> {
    this.fakeData.addToCart(productId, quantity);
    this.updateCartSignals();
    return of(undefined).pipe(delay(300));
  }

  removeFromCart(productId: number): Observable<void> {
    this.fakeData.removeFromCart(productId);
    this.updateCartSignals();
    return of(undefined).pipe(delay(300));
  }

  updateQuantity(productId: number, quantity: number): Observable<void> {
    this.fakeData.updateCartItemQuantity(productId, quantity);
    this.updateCartSignals();
    return of(undefined).pipe(delay(300));
  }

  clearCart(): Observable<void> {
    this.fakeData.clearCart();
    this.updateCartSignals();
    return of(undefined).pipe(delay(200));
  }

  private updateCartSignals(): void {
    this.cartItemCount.set(this.fakeData.getCartItemCount());
    this.cartTotal.set(this.fakeData.getCartTotal());
  }
}
