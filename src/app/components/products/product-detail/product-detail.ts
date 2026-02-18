import { Component, inject, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Subscription } from 'rxjs';
import { ProductService } from '../product-service';
import { Product } from '../product';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [MatProgressBarModule, MatCardModule, MatChipsModule, MatButtonModule,CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnChanges, OnDestroy {
  sub!: Subscription;
  private _productService = inject(ProductService);
  product: Product | null = null;
  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    const id = changes['productId'].currentValue;
    if (id && id > 0) {
      this.sub = this._productService.getProduct(id).subscribe((product) => {
        this.product = product;
      });
    }
  }
  @Input() productId: number = 0;
}
