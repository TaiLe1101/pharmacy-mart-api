import { Type } from 'class-transformer';
import { IsNumber, IsOptional } from 'class-validator';

export class UpdateStockDto {
    @IsNumber()
    @Type(() => Number)
    quantity: number;

    @IsOptional()
    operation?: 'increase' | 'decrease';
}
