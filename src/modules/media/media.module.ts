import { MediaFolder } from '@/entities/media-folder.entity';
import { MediaFile } from '@/entities/media_file.entity';
import { SystemUser } from '@/entities/system-user.entity';
import { PermissionModule } from '@/modules/permission/permission.module';
import { RolePermissionModule } from '@/modules/role-permission/role-permission.module';
import { UserRoleModule } from '@/modules/user-role/user-role.module';
import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MediaController } from './media.controller';
import { MediaService } from './media.service';
import { CloudModule } from '@/modules/cloud/cloud.module';

@Module({
    controllers: [MediaController],
    providers: [MediaService],
    exports: [MediaService],
    imports: [
        TypeOrmModule.forFeature([MediaFolder, MediaFile, SystemUser]),

        forwardRef(() => UserRoleModule),
        forwardRef(() => PermissionModule),
        forwardRef(() => RolePermissionModule),
        forwardRef(() => CloudModule),
    ],
})
export class MediaModule {}
