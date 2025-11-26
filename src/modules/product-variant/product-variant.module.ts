import { ProductVariant } from '@/entities/product-variant.entity';
import { PermissionModule } from '@/modules/permission/permission.module';
import { RolePermissionModule } from '@/modules/role-permission/role-permission.module';
import { UserRoleModule } from '@/modules/user-role/user-role.module';
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductVariantController } from './product-variant.controller';
import { ProductVariantService } from './product-variant.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([ProductVariant]),
        forwardRef(() => UserRoleModule),
        forwardRef(() => PermissionModule),
        forwardRef(() => RolePermissionModule),
    ],
    controllers: [ProductVariantController],
    providers: [ProductVariantService],
    exports: [ProductVariantService],
})
export class ProductVariantModule {}
