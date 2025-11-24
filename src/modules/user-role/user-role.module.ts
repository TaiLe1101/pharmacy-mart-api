import { Module } from '@nestjs/common';
import { UserRoleService } from './user-role.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRole } from '@/entities/user-roles.entity';

@Module({
    providers: [UserRoleService],
    imports: [TypeOrmModule.forFeature([UserRole])],
    exports: [UserRoleService],
})
export class UserRoleModule {}
