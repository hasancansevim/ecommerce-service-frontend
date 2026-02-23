import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../core/services/category.service';
import { Category } from '../../core/models/product.model';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
})
export class CategoriesComponent implements OnInit {
  categories = signal<Category[]>([]);
  loading = signal<boolean>(true);

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.fetchCategories();
  }

  fetchCategories() {
    this.loading.set(true);
    // Şimdilik fakeData üzerinden çalışacak, birazdan servisi güncelleyeceğiz
    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.categories.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Kategoriler yüklenirken hata oluştu', err);
        this.loading.set(false);
      },
    });
  }
}
