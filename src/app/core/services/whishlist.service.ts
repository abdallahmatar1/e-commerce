import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WhishlistService {
  private readonly httpClient = inject(HttpClient);
  addProductWhishlist(id: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/api/v1/wishlist`, {
      productId: id,
    });
  }
  getProductWishList(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + '/api/v1/wishlist');
  }
  removeWishList(id: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/api/v1/wishlist/${id}`);
  }
}
