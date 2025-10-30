import { Module } from '@nestjs/common';
import { ProductsV2Service } from './products.service';
import { ProductsV2Controller } from './products.controller';

@Module({
  controllers: [ProductsV2Controller],
  providers: [ProductsV2Service],
})
export class ProductsV2Module {}
