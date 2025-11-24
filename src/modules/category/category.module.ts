import { Category } from '@/entities/category.entity';
import { PermissionModule } from '@/modules/permission/permission.module';
import { RolePermissionModule } from '@/modules/role-permission/role-permission.module';
import { UserRoleModule } from '@/modules/user-role/user-role.module';
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';

@Module({
    controllers: [CategoryController],
    providers: [CategoryService],
    exports: [CategoryService],
    imports: [
        TypeOrmModule.forFeature([Category]),
        forwardRef(() => UserRoleModule),
        forwardRef(() => PermissionModule),
        forwardRef(() => RolePermissionModule),
    ],
})
export class CategoryModule {}
