import { Controller, Post } from '@nestjs/common';
import { OrderService } from './order.service';

@Controller('/orders')
export class OrderController {
  constructor(private orderServ: OrderService) {}
  @Post('addorder')
  addOrder() {
    return this.orderServ.createOrder(5);
  }
}
