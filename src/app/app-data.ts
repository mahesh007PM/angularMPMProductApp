import { ProductData } from './components/products/product-data';

import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Review } from './components/reviews/review';
import { Product } from './components/products/product';
import { ReviewData } from './components/reviews/review-data';

export class AppData implements InMemoryDbService{
createDb():{products:Product[],reviews:Review[]}{
    const products = ProductData.products;

    const reviews = ReviewData.reviews;
    return { products, reviews };
}
}
