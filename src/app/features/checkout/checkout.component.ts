import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { Cart } from '../../core/models/cart.model';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, LoadingComponent, EmptyStateComponent],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss',
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cart: Cart | null = null;
  isLoading = true;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/auth/login'], { queryParams: { returnUrl: '/checkout' } });
      return;
    }

    this.initForm();
    this.loadCart();
  }

  initForm(): void {
    const user = this.authService.currentUser();
    this.checkoutForm = this.fb.group({
      firstName: [user?.firstName || '', [Validators.required]],
      lastName: [user?.lastName || '', [Validators.required]],
      email: [user?.email || '', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      zipCode: ['', [Validators.required]],
      country: ['', [Validators.required]],
      paymentMethod: ['card', [Validators.required]],
      cardNumber: ['', [Validators.required]],
      cardExpiry: ['', [Validators.required]],
      cardCVC: ['', [Validators.required]],
    });
  }

  loadCart(): void {
    this.isLoading = true;
    this.cartService.getAll().subscribe({
      next: (cart) => {
        this.cart = cart.data[0];
        if (!cart || !cart.data || cart.data.length === 0) {
          this.router.navigate(['/cart']);
        }
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  getCartTotal(): number {
    if (!this.cart?.cartItems) return 0;
    return this.cart.cartItems.reduce((total, item) => {
      const product = item.product;
      if (!product) return total;
      return total + product.price * item.quantity;
    }, 0);
  }

  onSubmit(): void {
    /*
    if (this.checkoutForm.invalid || this.isSubmitting) return;

    this.isSubmitting = true;
    this.orderService.createOrder().subscribe({
      next: (order) => {
        if (order) {
          this.router.navigate(['/orders', order.id]);
        }
        this.isSubmitting = false;
      },
      error: () => {
        this.isSubmitting = false;
      },
    });
    */
  }
}
