import { PartialType } from '@nestjs/mapped-types';
import { ReqCreateProductDto } from './req-create-product.dto';

export class ReqUpdateProductDto extends PartialType(ReqCreateProductDto) {}
