import { Test, TestingModule } from '@nestjs/testing';
import { ProductsV2Service } from './products.service';

describe('ProductsService', () => {
  let service: ProductsV2Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsV2Service],
    }).compile();

    service = module.get<ProductsV2Service>(ProductsV2Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
