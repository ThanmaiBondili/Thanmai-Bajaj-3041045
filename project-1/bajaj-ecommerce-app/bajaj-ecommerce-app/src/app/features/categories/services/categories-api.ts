import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class CategoriesApi {
  private _baseUrl: string = 'http://localhost:9090/api';
  private _httpClient = inject(HttpClient);
  public getAllCategories(): Observable<{ categories: Category[] }> {
    return this._httpClient.get<{ categories: Category[] }>(`${this._baseUrl}/categories`);
  }

  public getCategoryDetails(categoryId: number): Observable<Category> {
    return this._httpClient.get<Category>(`${this._baseUrl}/categories/${categoryId}`);
  }
}
