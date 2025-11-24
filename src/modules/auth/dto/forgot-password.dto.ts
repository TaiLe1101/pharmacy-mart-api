import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class ForgotPasswordDto {
    @IsNotEmpty()
    @ApiProperty({
        description: 'Số điện thoại của người dùng',
        example: '0865850073',
        required: true,
        type: String,
    })
    phoneNumber: string;

    @IsNotEmpty()
    @ApiProperty({
        description: 'Mật khẩu mới',
        example: 'newPassword123',
        required: true,
        type: String,
    })
    password: string;
}
