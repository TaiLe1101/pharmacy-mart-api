import { ApiResponse } from '@/classes/api-response.class';
import { PaginationQuery } from '@/classes/pagination-query';
import { PERMISSIONS_KEY } from '@/constants';
import { Permissions } from '@/decorators/permission.decorator';
import { Product } from '@/entities/product.entity';
import { JwtAuthGuard } from '@/guards/jwt-auth.guards';
import { PermissionsGuard } from '@/guards/permission.guards';
import { ProductFilterDto } from '@/modules/product/dto/product-filter.dto';
import { ReqCreateProductDto } from '@/modules/product/dto/req-create-product.dto';
import { ReqUpdateProductDto } from '@/modules/product/dto/req-update-product.dto';
import {
    Body,
    Controller,
    Delete,
    Get,
    HttpStatus,
    Param,
    ParseIntPipe,
    Post,
    Put,
    Query,
    UseGuards,
} from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @Get('/get-all')
    async getAll(
        @Query() q: PaginationQuery,
        @Query() filter: ProductFilterDto,
    ) {
        const result = await this.productService.findProductsWithFilter(
            filter,
            q,
            false, // Only active products for public API
        );

        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Get('/get-detail/:id')
    async getProductById(@Param('id', ParseIntPipe) id: number) {
        const product = await this.productService.findOneOrThrow(id, {
            relations: {
                category: true,
                variants: true,
            },
        });

        return new ApiResponse(
            HttpStatus.OK,
            'Retrieved successfully',
            product,
        );
    }

    @Get('/get-by-slug/:slug')
    async getProductBySlug(@Param('slug') slug: string) {
        const product = await this.productService.findBySlug(slug);
        if (!product) {
            return new ApiResponse(
                HttpStatus.NOT_FOUND,
                'Product not found',
                null,
            );
        }

        return new ApiResponse(
            HttpStatus.OK,
            'Retrieved successfully',
            product,
        );
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product?.view_products?.name)
    @Get('/admin/get-all')
    async adminGetAll(
        @Query() q: PaginationQuery,
        @Query() filter: ProductFilterDto,
    ) {
        const result = await this.productService.findProductsWithFilter(
            filter,
            q,
            true, // Include inactive products for admin
        );

        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product?.view_detail_product?.name)
    @Get('/admin/get-detail/:id')
    async getProductByIdAdmin(@Param('id', ParseIntPipe) id: number) {
        const product = await this.productService.findOneOrThrow(id, {
            relations: {
                category: true,
                variants: true,
            },
        });

        return new ApiResponse(
            HttpStatus.OK,
            'Retrieved successfully',
            product,
        );
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product?.create_product?.name)
    @Post('/admin/create')
    async createProduct(@Body() reqBody: ReqCreateProductDto) {
        const reqProduct = Product.from(reqBody);
        const product = await this.productService.create(reqProduct);
        return new ApiResponse(
            HttpStatus.CREATED,
            'Created Successfully',
            product,
        );
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product?.edit_product?.name)
    @Put('/admin/update/:id')
    async updateProduct(
        @Param('id', ParseIntPipe) id: number,
        @Body() reqBody: ReqUpdateProductDto,
    ) {
        const reqProduct = Product.from(reqBody);
        const product = await this.productService.update(id, reqProduct);
        return new ApiResponse(HttpStatus.OK, 'Updated successfully', product);
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product?.delete_product?.name)
    @Delete('/admin/delete/:id')
    async deleteProduct(@Param('id', ParseIntPipe) id: number) {
        await this.productService.remove(id);
        return new ApiResponse(HttpStatus.OK, 'Deleted successfully', null);
    }
}
