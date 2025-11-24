import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRoleDto {
    @IsNotEmpty({ message: 'api.messages.error.roleNameRequired' })
    @IsString({ message: 'api.messages.error.roleNameIsString' })
    name: string;

    @IsNotEmpty({ message: 'api.messages.error.roleDescRequired' })
    @IsString({ message: 'api.messages.error.roleDescIsString' })
    desc: string;
}
