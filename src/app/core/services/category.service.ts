import { Injectable } from '@angular/core';
import { BaseService } from './base.service';

import { Category } from '../models/product.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CategoryService extends BaseService<Category> {
  constructor(http: HttpClient) {
    super(http, `${environment.apiUrl}/categories`);
  }
}
