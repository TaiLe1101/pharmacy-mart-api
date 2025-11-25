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

export class CreateProductVariantDto {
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
    price: number;

    @IsNumber()
    @IsOptional()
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
    pensPerBox?: number;

    @IsBoolean()
    @IsOptional()
    isStartingDose?: boolean;

    @IsBoolean()
    @IsOptional()
    isMaintenanceDose?: boolean;
}

export class ReqCreateProductDto {
    @IsString()
    @IsNotEmpty()
    slug: string;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    shortDescription?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsNumber()
    price: number;

    @IsString()
    @IsOptional()
    thumbnailUrl?: string;

    @IsArray()
    @IsOptional()
    images?: string[];

    @IsNumber()
    @IsOptional()
    stock?: number;

    @IsString()
    @IsNotEmpty()
    genericName: string;

    @IsString()
    @IsNotEmpty()
    brandName: string;

    @IsString()
    @IsOptional()
    manufacturer?: string;

    @IsBoolean()
    @IsOptional()
    requiresPrescription?: boolean;

    @IsString()
    @IsOptional()
    storageInstruction?: string;

    @IsString()
    @IsOptional()
    generalWarning?: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @IsNumber()
    @IsOptional()
    categoryId?: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateProductVariantDto)
    @IsOptional()
    variants?: CreateProductVariantDto[];
}
