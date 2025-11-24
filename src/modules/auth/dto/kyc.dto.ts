import { Expose } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class KYCDto {
    @ApiProperty({
        description: 'Họ và tên đầy đủ của người dùng',
        example: 'Nguyễn Văn A',
    })
    @Expose()
    @IsString()
    @IsNotEmpty()
    fullName: string;

    @ApiProperty({
        description: 'Giới tính (true: Nam, false: Nữ)',
        example: true,
    })
    @Expose()
    @IsBoolean()
    gender: boolean;

    @ApiProperty({
        description: 'Số CMND/CCCD',
        example: '123456789012',
    })
    @Expose()
    @IsString()
    @IsNotEmpty()
    identityNumber: string;

    @ApiProperty({
        description: 'Ngày sinh (định dạng DD/MM/YYYY)',
        example: '01/01/1990',
    })
    @Expose()
    @IsString()
    @IsNotEmpty()
    birthDate: string;

    @ApiProperty({
        description: 'Quốc tịch',
        example: 'Việt Nam',
    })
    @Expose()
    @IsString()
    @IsNotEmpty()
    nationality: string;

    @ApiProperty({
        description: 'Địa chỉ thường trú',
        example: '123 Đường ABC, Phường XYZ, Quận 1, TP.HCM',
    })
    @Expose()
    @IsString()
    @IsNotEmpty()
    address: string;

    @ApiProperty({
        description: 'URL ảnh mặt trước CMND/CCCD',
        example: 'https://example.com/front.jpg',
    })
    @Expose()
    @IsString()
    @IsNotEmpty()
    frontIdentityCard: string;

    @ApiProperty({
        description: 'URL ảnh mặt sau CMND/CCCD',
        example: 'https://example.com/back.jpg',
    })
    @Expose()
    @IsString()
    @IsNotEmpty()
    backIdentityCard: string;

    @ApiProperty({
        description: 'URL ảnh chụp selfie cùng CMND/CCCD',
        example: 'https://example.com/selfie.jpg',
    })
    @Expose()
    @IsString()
    @IsNotEmpty()
    selfieIdentityCard: string;
}
