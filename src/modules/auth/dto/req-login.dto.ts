import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class ReqLoginDto {
    @IsNotEmpty({ message: 'api.messages.error.phoneNumberRequired' })
    @IsString({ message: 'api.messages.error.phoneNumberIsString' })
    phoneNumber: string;

    @IsNotEmpty({ message: 'api.messages.error.regionIdRequired' })
    @IsNumber({}, { message: 'api.messages.error.regionIdIsNumber' })
    regionId: number;
}
