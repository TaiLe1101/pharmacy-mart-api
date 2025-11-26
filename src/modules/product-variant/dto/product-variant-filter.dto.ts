import { Type } from 'class-transformer';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class ProductVariantFilterDto {
    @IsString()
    @IsOptional()
    search?: string;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    productId?: number;

    @IsString()
    @IsOptional()
    dosageStrength?: string;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    minPrice?: number;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    maxPrice?: number;

    @IsBoolean()
    @IsOptional()
    @Type(() => Boolean)
    isStartingDose?: boolean;

    @IsBoolean()
    @IsOptional()
    @Type(() => Boolean)
    isMaintenanceDose?: boolean;

    @IsBoolean()
    @IsOptional()
    @Type(() => Boolean)
    inStock?: boolean; // Filter variants that have stock > 0
}
