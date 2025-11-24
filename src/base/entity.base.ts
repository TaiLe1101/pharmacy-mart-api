import { Expose, plainToInstance } from 'class-transformer';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class BaseEntity {
    @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

    @Column({
        name: 'created_at',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    @Expose()
    createdAt: Date;

    @Column({
        name: 'updated_at',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    })
    @Expose()
    updatedAt: Date;

    @Expose()
    @Column({
        name: 'is_removed',
        type: 'boolean',
        default: false,
    })
    isRemoved: boolean;

    @Expose()
    @Column({
        name: 'removed_date',
        type: 'timestamp',
        nullable: true,
    })
    removedDate: Date | null;

    @Expose()
    @Column({
        name: 'modified_by',
        type: 'varchar',
        nullable: true,
    })
    modifiedBy: string | null;

    static from<T>(this: new (...args: any[]) => T, plain: any): T {
        return plainToInstance(this, plain, {
            excludeExtraneousValues: true,
        });
    }
}
