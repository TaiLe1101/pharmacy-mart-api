import { BaseEntity } from '@/base/entity.base';
import { MediaFile } from '@/entities/media_file.entity';
import { SystemUser } from '@/entities/system-user.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';

@Entity('media_folders')
export class MediaFolder extends BaseEntity {
    @Expose()
    @Column({
        name: 'name',
        type: 'varchar',
    })
    name: string;

    @Expose()
    @Column({ name: 'parent_id', nullable: true })
    parentId: number | null;

    @Column({
        name: 'owner_id',
        type: 'int',
    })
    ownerId: number;

    //Relationship
    @ManyToOne(() => SystemUser, (systemUser) => systemUser.folders)
    @JoinColumn({ name: 'owner_id' })
    owner: SystemUser;

    @OneToMany(() => MediaFolder, (folder) => folder.parent)
    children: MediaFolder[];

    @ManyToOne(() => MediaFolder, (folder) => folder.children)
    @JoinColumn({ name: 'parent_id' })
    parent: MediaFolder | null;

    @OneToMany(() => MediaFile, (file) => file.folder)
    files: MediaFile[];
}
