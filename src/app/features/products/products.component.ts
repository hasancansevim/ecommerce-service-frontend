import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product, Category } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { CategoryService } from '../../core/services/category.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ProductCardComponent,
    LoadingComponent,
    EmptyStateComponent,
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  selectedCategory: number | null = null;
  searchQuery = '';
  isLoading = true;
  filteredProducts: Product[] = [];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.searchQuery = params['q'] || '';
      this.selectedCategory = params['category'] ? +params['category'] : null;
      this.loadProducts();
    });

    this.loadCategories();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getAll().subscribe({
      next: (products) => {
        this.products = products.data;
        this.applyFilters();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (categories) => {
        this.categories = categories.data;
      },
    });
  }

  applyFilters(): void {
    let filtered = [...this.products];

    if (this.searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          p.description?.toLowerCase().includes(this.searchQuery.toLowerCase()),
      );
    }

    if (this.selectedCategory) {
      filtered = filtered.filter((p) => p.categoryId === this.selectedCategory);
    }

    this.filteredProducts = filtered;
  }

  onCategorySelect(categoryId: number | null): void {
    this.selectedCategory = categoryId;
    this.router.navigate(['/products'], {
      queryParams: { category: categoryId || null },
      queryParamsHandling: 'merge',
    });
    this.applyFilters();
  }

  onSearch(query: string): void {
    this.searchQuery = query;
    this.router.navigate(['/products'], {
      queryParams: { q: query || null },
      queryParamsHandling: 'merge',
    });
    this.applyFilters();
  }

  clearFilters(): void {
    this.selectedCategory = null;
    this.searchQuery = '';
    this.router.navigate(['/products']);
    this.applyFilters();
  }
}
