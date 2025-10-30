import { Module } from '@nestjs/common';
import { ProductsModule } from './v1/products/products.module';
import { ProductsV2Module } from './v2/products/products.module';

@Module({
  imports: [ProductsModule, ProductsV2Module],
  controllers: [],
  providers: [],
})
export class AppModule {}
