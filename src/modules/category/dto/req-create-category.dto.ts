import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class ReqCreateCategoryDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    slug: string;

    @IsNumber()
    order: number;
}
