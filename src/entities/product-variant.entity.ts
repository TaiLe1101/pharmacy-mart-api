import { BaseEntity } from '@/base/entity.base';
import { Product } from '@/entities/product.entity';
import { Expose } from 'class-transformer';
import { Column, Entity, Index, ManyToOne } from 'typeorm';

@Entity('product_variants')
@Index('IDX_VARIANT_PRODUCT', ['productId'])
export class ProductVariant extends BaseEntity {
    @Expose()
    @Column({
        name: 'dosage_strength',
        type: 'varchar',
        length: 50,
        comment: 'Độ mạnh liều lượng - VD: 2.5mg',
    })
    dosageStrength: string;

    @Expose()
    @Column({
        name: 'volume',
        type: 'varchar',
        length: 50,
        nullable: true,
        comment: 'Thể tích bút tiêm - VD: 0.5ml',
    })
    volume: string;

    @Expose()
    @Column({
        name: 'sku',
        type: 'varchar',
        length: 100,
        unique: true,
    })
    sku: string;

    @Expose()
    @Column({ name: 'name', type: 'varchar', length: 255 })
    name: string;

    @Expose()
    @Column({ name: 'price', type: 'decimal', precision: 12, scale: 2 })
    price: number;

    @Expose()
    @Column({ name: 'stock', type: 'int', default: 0 })
    stock: number;

    @Expose()
    @Column({ name: 'active_ingredients', type: 'json', comment: 'Hoạt chất' })
    activeIngredients: Array<{
        name: string;
        strength: string;
    }>;

    @Expose()
    @Column({
        name: 'excipients',
        type: 'text',
        nullable: true,
        comment: 'Tá dược',
    })
    excipients: string;

    @Expose()
    @Column({
        name: 'contraindications',
        type: 'text',
        comment: 'Chống chỉ định',
    })
    contraindications: string;

    @Expose()
    @Column({
        name: 'warnings',
        type: 'text',
        nullable: true,
        comment: 'Cảnh báo & thận trọng',
    })
    warnings: string;

    @Expose()
    @Column({
        name: 'usage_instructions',
        type: 'text',
        nullable: true,
        comment: 'Hướng dẫn sử dụng',
    })
    usageInstructions: string;

    @Expose()
    @Column({
        name: 'pens_per_box',
        type: 'int',
        default: 4,
        comment: 'Số bút trong hộp',
    })
    pensPerBox: number;

    @Expose()
    @Column({
        name: 'is_starting_dose',
        type: 'boolean',
        default: false,
        comment: 'Liều khởi đầu',
    })
    isStartingDose: boolean;

    @Expose()
    @Column({
        name: 'is_maintenance_dose',
        type: 'boolean',
        default: false,
        comment: 'Liều duy trì',
    })
    isMaintenanceDose: boolean;

    @Expose()
    @Column({ name: 'product_id', type: 'int' })
    productId: number;

    @ManyToOne(() => Product, (product) => product.variants, {
        onDelete: 'CASCADE',
    })
    product: Product;
}
