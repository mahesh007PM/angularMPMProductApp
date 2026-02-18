import { Product } from "./product";

export class ProductData {
  static products:Product[] =[
    {
  id:4,
  productName:'Pruning Shears',
  productCode:'GDN-0031',
  description:'Sharp steel pruning shears for precise trimming.',
  price:14.99,
  quantityInStock:20,
  hasReviews:true
},
{
  id:5,
  productName:'Watering Can',
  productCode:'GDN-0034',
  description:'2 gallon plastic watering can with long spout.',
  price:12.49,
  quantityInStock:18,
  hasReviews:false
},
{
  id:6,
  productName:'Garden Hose',
  productCode:'GDN-0040',
  description:'50-foot flexible garden hose with spray nozzle.',
  price:29.99,
  quantityInStock:9,
  hasReviews:true
},
{
  id:7,
  productName:'Wheelbarrow',
  productCode:'GDN-0045',
  description:'Heavy-duty steel wheelbarrow with 6 cubic feet capacity.',
  price:89.99,
  quantityInStock:4,
  hasReviews:true
},
{
  id:8,
  productName:'Hand Trowel',
  productCode:'GDN-0050',
  description:'Compact stainless steel hand trowel for planting.',
  price:8.99,
  quantityInStock:25,
  hasReviews:false
},
{
  id:9,
  productName:'Garden Gloves',
  productCode:'GDN-0055',
  description:'Durable and breathable gardening gloves.',
  price:6.99,
  quantityInStock:30,
  hasReviews:true
}

  ]
}
