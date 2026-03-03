import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { BaseService } from './base.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductService extends BaseService<Product> {
  constructor(http: HttpClient) {
    super(http, `${environment.apiUrl}/products`);
  }
}
