import { Role } from '@/entities/role.entity';
import { PermissionModule } from '@/modules/permission/permission.module';
import { RolePermissionModule } from '@/modules/role-permission/role-permission.module';
import { SystemUserModule } from '@/modules/system-user/system-user.module';
import { UserRoleModule } from '@/modules/user-role/user-role.module';
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoleController } from './role.controller';
import { RoleService } from './role.service';

@Module({
    controllers: [RoleController],
    imports: [
        TypeOrmModule.forFeature([Role]),

        forwardRef(() => UserRoleModule),
        forwardRef(() => PermissionModule),
        forwardRef(() => RolePermissionModule),
        forwardRef(() => SystemUserModule),
    ],
    providers: [RoleService],
})
export class RoleModule {}
