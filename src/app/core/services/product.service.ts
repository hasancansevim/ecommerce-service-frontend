import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { FakeDataService } from './fake-data.service';
import { Product, Category, Store } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private fakeData: FakeDataService) {}

  getProducts(): Observable<Product[]> {
    return of(this.fakeData.getProducts()).pipe(delay(300));
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(this.fakeData.getProductById(id)).pipe(delay(200));
  }

  getProductsByCategory(categoryId: number): Observable<Product[]> {
    return of(this.fakeData.getProductsByCategory(categoryId)).pipe(delay(300));
  }

  searchProducts(query: string): Observable<Product[]> {
    return of(this.fakeData.searchProducts(query)).pipe(delay(400));
  }

  getCategories(): Observable<Category[]> {
    return of(this.fakeData.getCategories()).pipe(delay(200));
  }

  getCategoryById(id: number): Observable<Category | undefined> {
    return of(this.fakeData.getCategoryById(id)).pipe(delay(200));
  }

  getStores(): Observable<Store[]> {
    return of(this.fakeData.getStores()).pipe(delay(200));
  }

  getStoreById(id: number): Observable<Store | undefined> {
    return of(this.fakeData.getStoreById(id)).pipe(delay(200));
  }
}
