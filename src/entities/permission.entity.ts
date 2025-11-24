import { BaseEntity } from '@/base/entity.base';
import { RolePermission } from '@/entities/role-permission.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity('permissions')
export class Permission extends BaseEntity {
    @Expose()
    @Column({
        name: 'name',
        type: 'varchar',
        length: 255,
        unique: true,
        nullable: false,
    })
    name: string;

    @Expose()
    @Column({
        name: 'desc',
        type: 'varchar',
        length: 255,
        unique: false,
        nullable: false,
    })
    desc: string;

    @Expose()
    @Column({
        name: 'group_name',
        type: 'varchar',
        length: 255,
        unique: false,
        nullable: false,
    })
    groupName: string;

    @OneToMany(
        () => RolePermission,
        (rolePermission) => rolePermission.permission,
        { cascade: true },
    )
    rolePermissions: RolePermission[];
}
