import { Component, inject, OnDestroy, OnInit } from '@angular/core';

import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { Subscription, tap } from 'rxjs';
import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { ProductDetail } from "../product-detail/product-detail";
import {MatButtonModule} from '@angular/material/button';
@Component({
  selector: 'app-product-list',
  imports: [MatListModule, MatChipsModule, CommonModule, ProductDetail, MatButtonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit, OnDestroy {
  products: Product[] = [];
  selectedProductId: number = 0;
  sub!: Subscription;
  private _productService = inject(ProductService);

  ngOnInit() {
    this.sub = this._productService
      .getProductsData()
      .pipe(
        tap(() => {
          console.log('in component pipeline');
        }),
      )
      .subscribe((products) => {
        this.products = products;
        console.log(this.products);
      });
  }
  trackByProductId(index: number, product: Product): number {
    return product.id;
  }

  onSelected(ProductId: number) {
    this.selectedProductId = ProductId;
  }
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
