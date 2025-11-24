import { BaseEntity } from '@/base/entity.base';
import { Role } from '@/entities/role.entity';
import { SystemUser } from '@/entities/system-user.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity('user_roles')
export class UserRole extends BaseEntity {
    @Expose()
    @Column({
        name: 'user_id',
        type: 'int',
    })
    userId: number;

    @Expose()
    @Column({
        name: 'role_id',
        type: 'int',
    })
    roleId: number;

    @ManyToOne(() => SystemUser, (user) => user.userRoles, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'user_id' })
    user: SystemUser;

    @ManyToOne(() => Role, (role) => role.userRoles, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'role_id' })
    role: Role;
}
