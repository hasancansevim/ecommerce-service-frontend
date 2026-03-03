import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  @Input() product!: Product;
  isAddingToCart = false;

  constructor(private cartService: CartService) {}

  addToCart(event: Event): void {
    event.stopPropagation();
    if (this.isAddingToCart) return;

    this.isAddingToCart = true;

    const cartItemPayload = {
      productId: this.product.id,
      quantity: 1,
    };

    this.cartService.add(cartItemPayload as any).subscribe({
      next: (response) => {
        this.isAddingToCart = false;
        console.log('Sepete başarıyla eklendi!', response);
      },
      error: (err) => {
        this.isAddingToCart = false;
        console.error('Sepete eklerken hata oluştu:', err);
      },
    });
  }

  get discountPercentage(): number {
    if (this.product.basePrice > this.product.price) {
      return Math.round(
        ((this.product.basePrice - this.product.price) / this.product.basePrice) * 100,
      );
    }
    return 0;
  }

  get hasDiscount(): boolean {
    return this.product.basePrice > this.product.price;
  }
}
