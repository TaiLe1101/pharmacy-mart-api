import { CreateRolePermissionDto } from '@/modules/role/dto/create-role-permission.dto';
import { PartialType } from '@nestjs/swagger';

export class UpdateRolePermissionDto extends PartialType(
    CreateRolePermissionDto,
) {}
