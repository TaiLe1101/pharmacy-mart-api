import { Permission } from '@/entities/permission.entity';
import { RolePermissionModule } from '@/modules/role-permission/role-permission.module';
import { UserRoleModule } from '@/modules/user-role/user-role.module';
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PermissionController } from './permission.controller';
import { PermissionService } from './permission.service';
import { MetadataScanner } from '@nestjs/core';

@Module({
    providers: [PermissionService, MetadataScanner],
    imports: [
        TypeOrmModule.forFeature([Permission]),
        forwardRef(() => UserRoleModule),
        forwardRef(() => RolePermissionModule),
    ],
    exports: [PermissionService],
    controllers: [PermissionController],
})
export class PermissionModule {}
