import { BaseEntity } from '@/base/entity.base';
import { MediaFolder } from '@/entities/media-folder.entity';
import { SystemUser } from '@/entities/system-user.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity('media_files')
export class MediaFile extends BaseEntity {
    @Expose()
    @Column({
        name: 'name',
        type: 'varchar',
    })
    name: string;

    @Expose()
    @Column({
        name: 'url',
        type: 'varchar',
    })
    url: string;

    @Expose()
    @Column({
        name: 'public_id',
        type: 'varchar',
    })
    publicId: string;

    @Expose()
    @Column({
        name: 'mime_type',
        type: 'varchar',
    })
    mimeType: string;

    @Column({
        name: 'size',
        type: 'decimal',
    })
    size: number;

    @Column({
        name: 'folder_id',
        type: 'int',
    })
    folderId: number;

    @Column({
        name: 'owner_id',
        type: 'int',
    })
    ownerId: number;

    //Relationship
    @ManyToOne(() => MediaFolder, (mediaFolder) => mediaFolder.files)
    @JoinColumn({ name: 'folder_id' })
    folder: MediaFolder;

    @ManyToOne(() => SystemUser, (systemUser) => systemUser.files)
    @JoinColumn({ name: 'owner_id' })
    owner: SystemUser;
}
