import { PartialType } from '@nestjs/mapped-types';
import { CreateProductV2Dto } from './create-product.dto';

export class UpdateProductV2Dto extends PartialType(CreateProductV2Dto) {}
