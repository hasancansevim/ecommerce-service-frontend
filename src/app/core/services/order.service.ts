import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { FakeDataService } from './fake-data.service';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  constructor(private fakeData: FakeDataService) {}

  createOrder(): Observable<Order | null> {
    const order = this.fakeData.createOrder();
    return of(order).pipe(delay(500));
  }

  getOrders(): Observable<Order[]> {
    return of(this.fakeData.getOrders()).pipe(delay(300));
  }

  getOrderById(id: number): Observable<Order | undefined> {
    return of(this.fakeData.getOrderById(id)).pipe(delay(200));
  }
}
