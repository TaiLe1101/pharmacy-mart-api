import { BaseService } from '@/base/service.base';
import { PaginationQuery } from '@/classes/pagination-query';
import { ProductVariant } from '@/entities/product-variant.entity';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate, PaginationResult } from 'src/classes/pagination-response';
import { FindOptionsWhere, ILike, MoreThan, Repository } from 'typeorm';
import { ProductVariantFilterDto } from './dto/product-variant-filter.dto';
import { ReqCreateProductVariantDto } from './dto/req-create-product-variant.dto';
import { ReqUpdateProductVariantDto } from './dto/req-update-product-variant.dto';

@Injectable()
export class ProductVariantService extends BaseService<ProductVariant> {
    constructor(
        @InjectRepository(ProductVariant)
        private readonly productVariantRepository: Repository<ProductVariant>,
    ) {
        super(productVariantRepository);
    }

    async findVariantsWithFilter(
        filter: ProductVariantFilterDto,
        query: PaginationQuery,
    ): Promise<PaginationResult<ProductVariant>> {
        const whereCondition: FindOptionsWhere<ProductVariant> = {};

        // Apply filters
        if (filter.productId) {
            whereCondition.productId = filter.productId;
        }

        if (filter.dosageStrength) {
            whereCondition.dosageStrength = ILike(`%${filter.dosageStrength}%`);
        }

        if (filter.isStartingDose !== undefined) {
            whereCondition.isStartingDose = filter.isStartingDose;
        }

        if (filter.isMaintenanceDose !== undefined) {
            whereCondition.isMaintenanceDose = filter.isMaintenanceDose;
        }

        if (filter.inStock) {
            whereCondition.stock = MoreThan(0);
        }

        if (filter.search || filter.minPrice || filter.maxPrice) {
            // Use query builder for more complex conditions
            const queryBuilder = this.productVariantRepository
                .createQueryBuilder('variant')
                .leftJoinAndSelect('variant.product', 'product');

            // Apply basic filters
            if (filter.productId) {
                queryBuilder.andWhere('variant.productId = :productId', {
                    productId: filter.productId,
                });
            }

            if (filter.dosageStrength) {
                queryBuilder.andWhere(
                    'variant.dosageStrength LIKE :dosageStrength',
                    {
                        dosageStrength: `%${filter.dosageStrength}%`,
                    },
                );
            }

            if (filter.isStartingDose !== undefined) {
                queryBuilder.andWhere(
                    'variant.isStartingDose = :isStartingDose',
                    {
                        isStartingDose: filter.isStartingDose,
                    },
                );
            }

            if (filter.isMaintenanceDose !== undefined) {
                queryBuilder.andWhere(
                    'variant.isMaintenanceDose = :isMaintenanceDose',
                    {
                        isMaintenanceDose: filter.isMaintenanceDose,
                    },
                );
            }

            if (filter.inStock) {
                queryBuilder.andWhere('variant.stock > 0');
            }

            // Search across multiple fields
            if (filter.search) {
                queryBuilder.andWhere(
                    '(variant.name LIKE :search OR variant.sku LIKE :search OR variant.dosageStrength LIKE :search)',
                    { search: `%${filter.search}%` },
                );
            }

            // Price filters
            if (filter.minPrice) {
                queryBuilder.andWhere('variant.price >= :minPrice', {
                    minPrice: filter.minPrice,
                });
            }

            if (filter.maxPrice) {
                queryBuilder.andWhere('variant.price <= :maxPrice', {
                    maxPrice: filter.maxPrice,
                });
            }

            queryBuilder
                .orderBy('variant.createdAt', 'DESC')
                .skip((query.page - 1) * query.limit)
                .take(query.limit);

            const [items, total] = await queryBuilder.getManyAndCount();

            return {
                result: items,
                meta: {
                    page: Number(query.page),
                    limit: Number(query.limit),
                    total,
                    totalPages: Math.ceil(total / Number(query.limit)),
                },
            };
        }

        return await paginate(
            this.productVariantRepository,
            whereCondition,
            query,
            {
                order: { createdAt: 'DESC' },
                relations: { product: true },
            },
        );
    }

    async createVariant(
        createDto: ReqCreateProductVariantDto,
    ): Promise<ProductVariant> {
        // Check if SKU already exists
        const existingVariant = await this.productVariantRepository.findOne({
            where: { sku: createDto.sku },
        });

        if (existingVariant) {
            throw new NotFoundException('SKU already exists');
        }

        const variant = this.productVariantRepository.create(createDto);
        return await this.productVariantRepository.save(variant);
    }

    async updateVariant(
        id: number,
        updateDto: ReqUpdateProductVariantDto,
    ): Promise<ProductVariant> {
        const variant = await this.findOneOrThrow(id);

        // Check if SKU already exists (exclude current variant)
        if (updateDto.sku) {
            const existingVariant = await this.productVariantRepository.findOne(
                {
                    where: { sku: updateDto.sku },
                },
            );

            if (existingVariant && existingVariant.id !== id) {
                throw new NotFoundException('SKU already exists');
            }
        }

        Object.assign(variant, updateDto);
        return await this.productVariantRepository.save(variant);
    }

    async deleteVariant(id: number): Promise<void> {
        const variant = await this.findOneOrThrow(id);
        await this.productVariantRepository.remove(variant);
    }

    async findVariantsByProductId(
        productId: number,
    ): Promise<ProductVariant[]> {
        return await this.productVariantRepository.find({
            where: { productId },
            order: { createdAt: 'DESC' },
        });
    }

    async findVariantBySku(sku: string): Promise<ProductVariant | null> {
        return await this.productVariantRepository.findOne({
            where: { sku },
            relations: { product: true },
        });
    }

    async updateStock(
        id: number,
        quantity: number,
        operation: 'increase' | 'decrease' = 'increase',
    ): Promise<ProductVariant> {
        const variant = await this.findOneOrThrow(id);

        if (operation === 'increase') {
            variant.stock += quantity;
        } else {
            variant.stock = Math.max(0, variant.stock - quantity);
        }

        return await this.productVariantRepository.save(variant);
    }
}
