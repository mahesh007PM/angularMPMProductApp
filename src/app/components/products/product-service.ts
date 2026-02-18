import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Product } from './product';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productUrl = 'api/products';

  private _http = inject(HttpClient);

  getProductsData(): Observable<Product[]> {
    return this._http.get<Product[]>(this.productUrl).pipe(
      tap((data) => {
        console.log('In http.get pipeline', data);
      }),
    );
  }

  getProduct(id: number) {
    const productUrl = this.productUrl + '/' + id;
    return this._http.get<Product>(productUrl).pipe(
      tap(() => {
        console.log('In http.get by id pipeline');
      }),
    );
  }
}
