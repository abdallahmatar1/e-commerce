import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private readonly httpClient = inject(HttpClient);
  getAllGategories(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/categories`);
  }
  getSpeficiCategory(id: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/categories/${id}`);
  }
}
