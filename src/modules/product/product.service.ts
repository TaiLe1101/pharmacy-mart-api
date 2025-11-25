import { BaseService } from '@/base/service.base';
import { PaginationQuery } from '@/classes/pagination-query';
import { Product } from '@/entities/product.entity';
import { ProductFilterDto } from '@/modules/product/dto/product-filter.dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate, PaginationResult } from 'src/classes/pagination-response';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';

@Injectable()
export class ProductService extends BaseService<Product> {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) {
        super(productRepository);
    }

    async findProductsWithFilter(
        filter: ProductFilterDto,
        query: PaginationQuery,
        includeInactive: boolean = false,
    ): Promise<PaginationResult<Product>> {
        const whereCondition: FindOptionsWhere<Product> = {};

        // Base condition for active products (unless admin is requesting all)
        if (!includeInactive) {
            whereCondition.isActive = true;
        }

        // Apply filters
        if (filter.categoryId) {
            whereCondition.categoryId = filter.categoryId;
        }

        if (filter.requiresPrescription !== undefined) {
            whereCondition.requiresPrescription = filter.requiresPrescription;
        }

        if (filter.isActive !== undefined && includeInactive) {
            whereCondition.isActive = filter.isActive;
        }

        if (filter.genericName) {
            whereCondition.genericName = ILike(`%${filter.genericName}%`);
        }

        if (filter.brandName) {
            whereCondition.brandName = ILike(`%${filter.brandName}%`);
        }

        if (filter.manufacturer) {
            whereCondition.manufacturer = ILike(`%${filter.manufacturer}%`);
        }

        if (filter.search) {
            // For search, we'll need to use query builder for more complex OR conditions
            const queryBuilder =
                this.productRepository.createQueryBuilder('product');

            queryBuilder
                .leftJoinAndSelect('product.category', 'category')
                .leftJoinAndSelect('product.variants', 'variants')
                .where('product.isActive = :isActive', {
                    isActive: includeInactive ? undefined : true,
                })
                .andWhere(
                    '(product.name LIKE :search OR product.genericName LIKE :search OR product.brandName LIKE :search OR product.manufacturer LIKE :search OR product.shortDescription LIKE :search)',
                    { search: `%${filter.search}%` },
                );

            // Apply other filters to query builder
            if (filter.categoryId) {
                queryBuilder.andWhere('product.categoryId = :categoryId', {
                    categoryId: filter.categoryId,
                });
            }

            if (filter.requiresPrescription !== undefined) {
                queryBuilder.andWhere(
                    'product.requiresPrescription = :requiresPrescription',
                    {
                        requiresPrescription: filter.requiresPrescription,
                    },
                );
            }

            if (filter.minPrice) {
                queryBuilder.andWhere('product.price >= :minPrice', {
                    minPrice: filter.minPrice,
                });
            }

            if (filter.maxPrice) {
                queryBuilder.andWhere('product.price <= :maxPrice', {
                    maxPrice: filter.maxPrice,
                });
            }

            queryBuilder
                .orderBy('product.createdAt', 'DESC')
                .skip((query.page - 1) * query.limit)
                .take(query.limit);

            const [products, total] = await queryBuilder.getManyAndCount();

            return {
                result: products,
                meta: {
                    page: query.page,
                    limit: query.limit,
                    total,
                    totalPages: Math.ceil(total / query.limit),
                },
            };
        }

        // For non-search queries, use the standard pagination
        return await paginate(this.productRepository, whereCondition, query, {
            relations: {
                category: true,
                variants: true,
            },
            order: {
                createdAt: 'DESC',
            },
        });
    }

    async findBySlug(slug: string): Promise<Product | null> {
        return await this.productRepository.findOne({
            where: { slug, isActive: true },
            relations: {
                category: true,
                variants: true,
            },
        });
    }

    async findActiveProducts(
        query: PaginationQuery,
    ): Promise<PaginationResult<Product>> {
        return await this.findWithPagination({ isActive: true }, query, {
            relations: {
                category: true,
                variants: true,
            },
            order: {
                createdAt: 'DESC',
            },
        });
    }
}
