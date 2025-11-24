import { IsOptional, IsString } from 'class-validator';

export class ReqRegisterDto {
    @IsString()
    @IsOptional()
    fullName?: string;

    @IsString()
    phoneNumber: string;

    @IsString()
    password: string;
}
