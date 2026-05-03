import { Controller, Get, Param } from '@nestjs/common';
import { Product } from 'src/common/interfaces/product';
import { ProductsService } from './products.service';

@Controller('/products')
export class ProductsController {
  constructor(private productServ: ProductsService) {}
  @Get()
  getAllProducts(): Product[] {
    return this.productServ.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string): Product | undefined {
    return this.productServ.findOne(id);
  }
}
