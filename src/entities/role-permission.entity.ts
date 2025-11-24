import { BaseEntity } from '@/base/entity.base';
import { Permission } from '@/entities/permission.entity';
import { Role } from '@/entities/role.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity('role_permissions')
export class RolePermission extends BaseEntity {
    @Expose()
    @Column({
        name: 'role_id',
    })
    @ManyToOne(() => Role, (role) => role.id)
    roleId: number;

    @Expose()
    @Column({
        name: 'permission_id',
    })
    @ManyToOne(() => Permission, (permission) => permission.id)
    permissionId: number;

    @ManyToOne(() => Role, (role) => role.rolePermissions, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'role_id' })
    role: Role;

    @ManyToOne(() => Permission, (permission) => permission.rolePermissions, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'permission_id' })
    permission: Permission;
}
