import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ListResponseModel } from '../models/list-response.model';

@Injectable({
  providedIn: 'root',
})
export abstract class BaseService<T> {
  constructor(
    protected http: HttpClient,
    protected apiUrl: string,
  ) {}

  getAll(): Observable<ListResponseModel<T>> {
    return this.http.get<ListResponseModel<T>>(this.apiUrl);
  }

  getById(id: number) {
    let newUrl = `${this.apiUrl}/${id.toString()}`;
    return this.http.get<ListResponseModel<T>>(newUrl);
  }

  add(entity: T): Observable<ListResponseModel<T>> {
    return this.http.post<ListResponseModel<T>>(this.apiUrl, entity);
  }

  update(id: number, entity: T): Observable<ListResponseModel<T>> {
    return this.http.put<ListResponseModel<T>>(`${this.apiUrl}/${id}`, entity);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
