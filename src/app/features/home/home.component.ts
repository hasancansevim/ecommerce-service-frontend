import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product, Category } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { CategoryService } from '../../core/services/category.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent, LoadingComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  categories: Category[] = [];
  isLoading = true;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.productService.getAll().subscribe({
      next: (products) => {
        this.featuredProducts = products.data.slice(0, 8);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });

    this.categoryService.getAll().subscribe({
      next: (categories) => {
        this.categories = categories.data.slice(0, 6);
      },
    });
  }

  getCategoryIcon(categoryName: string): string {
    const icons: { [key: string]: string } = {
      Laptops: '💻',
      Smartphones: '📱',
      Audio: '🎧',
      TVs: '📺',
      Shoes: '👟',
      Cameras: '📷',
      Wearables: '⌚',
    };
    return icons[categoryName] || '🛍️';
  }
}
