export class CreateSystemUserDto {
    fullName: string;

    password: string;

    phoneNumber: string;

    gender: boolean;

    address?: string;

    roomName?: string;

    roleId: number;

    regionId: number | null;
}
