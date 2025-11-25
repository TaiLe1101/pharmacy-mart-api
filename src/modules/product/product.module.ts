import { Product } from '@/entities/product.entity';
import { PermissionModule } from '@/modules/permission/permission.module';
import { RolePermissionModule } from '@/modules/role-permission/role-permission.module';
import { UserRoleModule } from '@/modules/user-role/user-role.module';
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';

@Module({
    controllers: [ProductController],
    providers: [ProductService],
    exports: [ProductService],
    imports: [
        TypeOrmModule.forFeature([Product]),
        forwardRef(() => UserRoleModule),
        forwardRef(() => PermissionModule),
        forwardRef(() => RolePermissionModule),
    ],
})
export class ProductModule {}
