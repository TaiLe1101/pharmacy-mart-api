import { BaseEntity } from '@/base/entity.base';
import { Expose } from 'class-transformer';
import { Column, Entity } from 'typeorm';

@Entity('system_configs')
export class SystemConfig extends BaseEntity {
    @Expose()
    @Column({ name: 'key', type: 'varchar', length: 255 })
    key: string;

    @Expose()
    @Column({ name: 'value', type: 'longtext' })
    value: string;

    @Expose()
    @Column({ name: 'description', type: 'varchar', length: 255 })
    description: string;
}
