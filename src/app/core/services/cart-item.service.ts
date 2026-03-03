import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { CartItem } from '../models/cart.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CartItemService extends BaseService<CartItem> {
  constructor(http: HttpClient) {
    const apiUrl = `${environment.apiUrl}/cart_items`;
    super(http, apiUrl);
  }

  clearCartItems() {
    return this.http.delete(this.apiUrl);
  }

  increaseItemQuantity(id: number, amount: number) {
    const newUrl = `${this.apiUrl}/increase/${id}`;
    return this.http.put(newUrl, amount);
  }

  decreaseItemQuantity(id: number, amount: number) {
    const newUrl = `${this.apiUrl}/decrease/${id}`;
    return this.http.put(newUrl, amount);
  }
}
