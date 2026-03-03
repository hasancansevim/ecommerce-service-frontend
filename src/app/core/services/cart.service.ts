import { Injectable, signal } from '@angular/core';
import { Cart, CartItem } from '../models/cart.model';
import { BaseService } from './base.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';
import { ListResponseModel } from '../models/list-response.model';

@Injectable({
  providedIn: 'root',
})
export class CartService extends BaseService<Cart> {
  constructor(http: HttpClient) {
    super(http, `${environment.apiUrl}/carts`);
  }
}
