import { Type } from 'class-transformer';
import {
    IsArray,
    IsBoolean,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    ValidateNested,
} from 'class-validator';

export class ActiveIngredientDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    strength: string;
}

export class ReqCreateProductVariantDto {
    @IsString()
    @IsNotEmpty()
    dosageStrength: string;

    @IsString()
    @IsOptional()
    volume?: string;

    @IsString()
    @IsNotEmpty()
    sku: string;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @Type(() => Number)
    price: number;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    stock?: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ActiveIngredientDto)
    activeIngredients: ActiveIngredientDto[];

    @IsString()
    @IsOptional()
    excipients?: string;

    @IsString()
    @IsNotEmpty()
    contraindications: string;

    @IsString()
    @IsOptional()
    warnings?: string;

    @IsString()
    @IsOptional()
    usageInstructions?: string;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    pensPerBox?: number;

    @IsBoolean()
    @IsOptional()
    isStartingDose?: boolean;

    @IsBoolean()
    @IsOptional()
    isMaintenanceDose?: boolean;

    @IsNumber()
    @Type(() => Number)
    productId: number;
}
