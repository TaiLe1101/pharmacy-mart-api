import { PermissionModule } from '@/modules/permission/permission.module';
import { SystemUserModule } from '@/modules/system-user/system-user.module';
import { UserRoleModule } from '@/modules/user-role/user-role.module';
import { forwardRef, Module } from '@nestjs/common';
import { TokenModule } from 'src/modules/token/token.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
    controllers: [AuthController],
    providers: [AuthService],
    imports: [
        forwardRef(() => TokenModule),
        forwardRef(() => SystemUserModule),
        forwardRef(() => UserRoleModule),
        forwardRef(() => PermissionModule),
    ],
})
export class AuthModule {}
