import { Review } from './review';

export class ReviewData {
  static reviews: Review[] = [
    {
      id: 1,
      productId: 10,
      userName: 'John',
      title: 'Great product',
      text: 'I really enjoyed using this product. It exceeded my expectations and I would highly recommend it to others.',
    },
    {
      id: 2,
      productId: 12,
      userName: 'Jane',
      title: 'Not bad',
      text: 'The product is decent for its price. It has some good features, but there are also a few drawbacks that you should be aware of.',
    },
  ];
}
