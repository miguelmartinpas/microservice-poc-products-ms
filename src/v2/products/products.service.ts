import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { CreateProductV2Dto } from './dto/create-product.dto';
import { UpdateProductV2Dto } from './dto/update-product.dto';
import { ProductV2 } from './entities/product.entity';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class ProductsV2Service extends PrismaClient implements OnModuleInit {
  
  private readonly logger = new Logger('ProductsService');

  onModuleInit() {
    this.$connect();
    this.logger.log('Database connected');
  }

  private products: ProductV2[] = []

  create(createProductDto: CreateProductV2Dto) {
    const { name, price} = createProductDto;

    const newProduct = new ProductV2((new Date()).toISOString(), name, price)
    this.products.push(newProduct);

    return newProduct;

    return createProductDto;
  }

  findAll() {
    return this.products;
  }

  findOne(id: string) {
    const product = this.products.find(p => p.id === id);

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    return product;
  }

  update(id: string, updateProductDto: UpdateProductV2Dto) {
    return { msg: `This action updates a #${id} product`};
  }

  remove(id: string) {
    const product = this.findOne(id);

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    const productsFilterd = this.products.filter(p => p.id !== id);

    this.products = productsFilterd;

    return product;
  }
}
