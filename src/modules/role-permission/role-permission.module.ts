import { Module } from '@nestjs/common';
import { RolePermissionService } from './role-permission.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolePermission } from '@/entities/role-permission.entity';

@Module({
    providers: [RolePermissionService],
    imports: [TypeOrmModule.forFeature([RolePermission])],
    exports: [RolePermissionService],
})
export class RolePermissionModule {}
