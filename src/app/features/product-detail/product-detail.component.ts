import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';
import { LoadingComponent } from '../../shared/components/loading/loading.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, LoadingComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss',
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  isLoading = true;
  quantity = 1;
  isAddingToCart = false;
  selectedImageIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(+id);
    }
  }

  loadProduct(id: number): void {
    this.isLoading = true;
    this.productService.getById(id).subscribe({
      next: (product) => {
        this.product = product.data[0] || null;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stockQuantity) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (!this.product || this.isAddingToCart) return;

    this.isAddingToCart = true;
    this.cartService.addToCart(this.product.id, this.quantity).subscribe({
      next: () => {
        this.isAddingToCart = false;
        // Show success message or navigate to cart
      },
      error: () => {
        this.isAddingToCart = false;
      },
    });
  }

  buyNow(): void {
    if (!this.product) return;
    this.addToCart();
    // Navigate to checkout after adding to cart
    setTimeout(() => {
      this.router.navigate(['/checkout']);
    }, 500);
  }

  get discountPercentage(): number {
    if (!this.product) return 0;
    if (this.product.basePrice > this.product.price) {
      return Math.round(
        ((this.product.basePrice - this.product.price) / this.product.basePrice) * 100,
      );
    }
    return 0;
  }

  get hasDiscount(): boolean {
    return this.product ? this.product.basePrice > this.product.price : false;
  }
}
