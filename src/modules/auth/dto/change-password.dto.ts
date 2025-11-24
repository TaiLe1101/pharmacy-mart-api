import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ChangePasswordDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'Mật khẩu cũ của người dùng',
        example: '123456',
        required: true,
        type: String,
    })
    oldPassword: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'Mật khẩu mới của người dùng',
        example: '123456',
        required: true,
        type: String,
    })
    newPassword: string;
}
