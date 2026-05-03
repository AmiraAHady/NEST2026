import { Injectable, Scope } from '@nestjs/common';
import { Product } from 'src/common/interfaces/product';

@Injectable({ scope: Scope.TRANSIENT })
export class ProductsService {
  private products: Product[] = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'TV', price: 1000 },
  ];

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: string): Product | undefined {
    return this.products.find((product) => product.id == parseInt(id));
  }
}
