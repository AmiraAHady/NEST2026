import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Product } from 'src/common/interfaces/product';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';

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

  @Post('/addproduct')
  createProduct(@Body() body: CreateProductDto) {
    return {
      message: 'Product Created',
      product: body,
    };
  }
}
