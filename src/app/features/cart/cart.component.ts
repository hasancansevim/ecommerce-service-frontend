import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartItemService } from '../../core/services/cart-item.service';
import { Cart, CartItem } from '../../core/models/cart.model';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, LoadingComponent, EmptyStateComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  isLoading = true;
  isUpdating = false;

  constructor(
    private cartItemService: CartItemService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.isLoading = true;
    this.cartService.getAll().subscribe({
      next: (cart) => {
        this.cart = cart.data[0];
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  updateQuantity(item: CartItem, quantity: number): void {
    if (quantity < 1) {
      this.removeItem(item.productId);
      return;
    }

    this.isUpdating = true;
    this.cartService.updateQuantity(item.id, quantity).subscribe({
      next: () => {
        this.loadCart();
        this.isUpdating = false;
      },
      error: () => {
        this.isUpdating = false;
      },
    });
  }

  removeItem(cartItemId: number): void {
    this.isUpdating = true;
    this.cartItemService.delete(cartItemId).subscribe({
      next: () => {
        this.loadCart();
        this.isUpdating = false;
      },
      error: () => {
        this.isUpdating = false;
      },
    });
  }

  getItemTotal(item: CartItem): number {
    const product = item.product;
    if (!product) return 0;
    return product.price * item.quantity;
  }

  getCartTotal(): number {
    if (!this.cart?.cartItems) return 0;
    return this.cart.cartItems.reduce((total, item) => total + this.getItemTotal(item), 0);
  }
}
