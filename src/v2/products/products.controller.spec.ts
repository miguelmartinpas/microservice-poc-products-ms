import { Test, TestingModule } from '@nestjs/testing';
import { ProductsV2Controller } from './products.controller';
import { ProductsV2Service } from './products.service';

describe('ProductsController', () => {
  let controller: ProductsV2Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsV2Controller],
      providers: [ProductsV2Service],
    }).compile();

    controller = module.get<ProductsV2Controller>(ProductsV2Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
