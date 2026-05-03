import { Injectable } from '@nestjs/common';
import { ProductsService } from '../products/products.service';

@Injectable()
export class OrderService {
  constructor(private productServ: ProductsService) {}
  createOrder(id: any) {
    const product = this.productServ.findOne(id);

    if (!product) {
      return { message: 'Product Not Founded' };
    }
    return {
      message: 'order Created!',
    };
  }
}
