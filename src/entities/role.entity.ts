import { BaseEntity } from '@/base/entity.base';
import { RolePermission } from '@/entities/role-permission.entity';
import { UserRole } from '@/entities/user-roles.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity('roles')
export class Role extends BaseEntity {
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

    @OneToMany(() => RolePermission, (rolePermission) => rolePermission.role, {
        cascade: true,
    })
    rolePermissions: RolePermission[];

    @OneToMany(() => UserRole, (userRole) => userRole.role, { cascade: true })
    userRoles: UserRole[];
}
