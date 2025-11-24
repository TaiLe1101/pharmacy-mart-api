import { BaseEntity } from '@/base/entity.base';
import { Product } from '@/entities/product.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity('categories')
export class Category extends BaseEntity {
    @Expose()
    @Column({
        name: 'title',
        type: 'varchar',
        length: 255,
    })
    title: string;

    @Expose()
    @Column({
        name: 'slug',
        type: 'varchar',
        length: 255,
        unique: true,
    })
    slug: string;

    @Expose()
    @Column({
        name: 'order',
        type: 'int',
        default: 0,
    })
    order: number;

    @OneToMany(() => Product, (product) => product.category)
    products: Product[];
}
