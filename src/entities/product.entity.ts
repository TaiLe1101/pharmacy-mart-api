import { BaseEntity } from '@/base/entity.base';
import { Category } from '@/entities/category.entity';
import { ProductVariant } from '@/entities/product-variant.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, Index, ManyToOne, OneToMany } from 'typeorm';

@Entity('products')
@Index('IDX_PRODUCTS_ACTIVE', ['isActive'])
@Index('IDX_PRODUCTS_CATEGORY', ['categoryId'])
export class Product extends BaseEntity {
    @Expose()
    @Column({
        name: 'slug',
        type: 'varchar',
        length: 255,
        unique: true,
        comment: 'Slug để SEO',
    })
    slug: string;

    @Expose()
    @Column({
        name: 'name',
        type: 'varchar',
        length: 255,
        comment: 'Tên sản phẩm',
    })
    name: string;

    @Expose()
    @Column({
        name: 'short_description',
        type: 'varchar',
        length: 255,
        nullable: true,
        comment: 'Mô tả ngắn',
    })
    shortDescription: string;

    @Expose()
    @Column({
        name: 'description',
        type: 'text',
        nullable: true,
        comment: 'Mô tả chi tiết',
    })
    description: string;

    @Expose()
    @Column({
        name: 'price',
        type: 'decimal',
        precision: 12,
        scale: 2,
        comment: 'Giá bán (USD)',
    })
    price: number;

    @Expose()
    @Column({
        name: 'thumbnail_url',
        type: 'varchar',
        length: 255,
        nullable: true,
        comment: 'URL hình thu nhỏ',
    })
    thumbnailUrl: string;

    @Expose()
    @Column({
        name: 'images',
        type: 'json',
        nullable: true,
        comment: 'Mảng URL ảnh sản phẩm',
    })
    images: string[];

    @Expose()
    @Column({
        name: 'stock',
        type: 'int',
        default: 0,
        comment: 'Số lượng tồn kho',
    })
    stock: number;

    @Expose()
    @Column({
        name: 'generic_name',
        type: 'varchar',
        length: 255,
        comment: 'Tên hoạt chất',
    })
    genericName: string;

    @Expose()
    @Column({
        name: 'brand_name',
        type: 'varchar',
        length: 255,
        comment: 'Tên thương mại',
    })
    brandName: string;

    @Expose()
    @Column({
        name: 'manufacturer',
        type: 'varchar',
        length: 255,
        nullable: true,
        comment: 'Nhà sản xuất',
    })
    manufacturer: string;

    @Expose()
    @Column({
        name: 'requires_prescription',
        type: 'boolean',
        default: true,
        comment: 'Có cần đơn thuốc không',
    })
    requiresPrescription: boolean;

    @Expose()
    @Column({
        name: 'storage_instruction',
        type: 'text',
        nullable: true,
        comment: 'Hướng dẫn bảo quản',
    })
    storageInstruction: string;

    @Expose()
    @Column({
        name: 'general_warning',
        type: 'text',
        nullable: true,
        comment: 'Cảnh báo chung',
    })
    generalWarning: string;

    @Expose()
    @Column({
        name: 'is_active',
        type: 'boolean',
        default: true,
        comment: 'Hiển thị trên web',
    })
    isActive: boolean;

    @Expose()
    @Column({ name: 'category_id', type: 'int', nullable: true })
    categoryId: number;

    @ManyToOne(() => Category, (category) => category.products, {
        onDelete: 'SET NULL',
    })
    category: Category;

    @OneToMany(() => ProductVariant, (variant) => variant.product, {
        cascade: true,
    })
    variants: ProductVariant[];

    // @OneToMany(() => OrderItem, (oi) => oi.product)
    // orderItems: OrderItem[];

    // @OneToMany(() => CartItem, (ci) => ci.product)
    // cartItems: CartItem[];
}
