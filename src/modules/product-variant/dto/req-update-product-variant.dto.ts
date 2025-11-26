import { PartialType } from '@nestjs/mapped-types';
import { ReqCreateProductVariantDto } from './req-create-product-variant.dto';
import { IsOptional, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class ReqUpdateProductVariantDto extends PartialType(
    ReqCreateProductVariantDto,
) {
    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    productId?: number;
}
