import { SystemUser } from '@/entities/system-user.entity';
import { UserRole } from '@/entities/user-roles.entity';
import { PermissionModule } from '@/modules/permission/permission.module';
import { RolePermissionModule } from '@/modules/role-permission/role-permission.module';
import { UserRoleModule } from '@/modules/user-role/user-role.module';
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SystemUserController } from './system-user.controller';
import { SystemUserService } from './system-user.service';

@Module({
    controllers: [SystemUserController],
    providers: [SystemUserService],
    imports: [
        TypeOrmModule.forFeature([SystemUser, UserRole]),
        forwardRef(() => UserRoleModule),
        forwardRef(() => PermissionModule),
        forwardRef(() => RolePermissionModule),
    ],
    exports: [SystemUserService],
})
export class SystemUserModule {}
