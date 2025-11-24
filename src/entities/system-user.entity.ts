import { BaseEntity } from '@/base/entity.base';
import { MediaFolder } from '@/entities/media-folder.entity';
import { MediaFile } from '@/entities/media_file.entity';
import { UserRole } from '@/entities/user-roles.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, OneToMany } from 'typeorm';

export enum KycStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
}

@Entity('system_users')
export class SystemUser extends BaseEntity {
    @Expose()
    @Column({
        name: 'username',
        type: 'varchar',
        length: 255,
        nullable: false,
        unique: true,
    })
    username: string;

    @Expose()
    @Column({
        name: 'password',
        type: 'varchar',
        length: 255,
        nullable: false,
    })
    password: string;

    @Expose()
    @Column({
        name: 'thumbnail',
        type: 'varchar',
        length: 255,
        nullable: true,
    })
    thumbnail: string;

    @Expose()
    @Column({
        name: 'full_name',
        type: 'varchar',
        length: 255,
        nullable: true,
    })
    fullName: string;

    @Expose()
    @Column({
        name: 'gender',
        type: 'boolean',
        default: true,
    })
    gender: boolean;

    @Expose()
    @Column({
        name: 'refresh_token',
        type: 'varchar',
        length: 255,
        nullable: true,
    })
    refreshToken: string;

    @Expose()
    @Column({
        name: 'region_id',
        type: 'int',
        nullable: true,
    })
    regionId: number;

    @OneToMany(() => UserRole, (userRole) => userRole.user, { cascade: true })
    userRoles: UserRole[];

    @OneToMany(() => MediaFolder, (mediaFolder) => mediaFolder.owner)
    folders: MediaFolder[];

    @OneToMany(() => MediaFile, (mediaFile) => mediaFile.owner)
    files: MediaFile[];
}
