import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class RefreshTokenDto {
    @IsNotEmpty()
    @IsNumber()
    @ApiProperty({
        description: 'ID của người dùng',
        example: 1,
        required: true,
        type: Number,
    })
    userId: number;
}
