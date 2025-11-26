import { ApiResponse } from '@/classes/api-response.class';
import { PaginationQuery } from '@/classes/pagination-query';
import { PERMISSIONS_KEY } from '@/constants';
import { Permissions } from '@/decorators/permission.decorator';
import { JwtAuthGuard } from '@/guards/jwt-auth.guards';
import { PermissionsGuard } from '@/guards/permission.guards';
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
import { ProductVariantFilterDto } from './dto/product-variant-filter.dto';
import { ReqCreateProductVariantDto } from './dto/req-create-product-variant.dto';
import { ReqUpdateProductVariantDto } from './dto/req-update-product-variant.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { ProductVariantService } from './product-variant.service';

@Controller('product-variant')
export class ProductVariantController {
    constructor(
        private readonly productVariantService: ProductVariantService,
    ) {}

    @Get('/get-all')
    async getAll(
        @Query() q: PaginationQuery,
        @Query() filter: ProductVariantFilterDto,
    ) {
        const result = await this.productVariantService.findVariantsWithFilter(
            filter,
            q,
        );

        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Get('/get-detail/:id')
    async getVariantById(@Param('id', ParseIntPipe) id: number) {
        const variant = await this.productVariantService.findOneOrThrow(id, {
            relations: {
                product: true,
            },
        });

        return new ApiResponse(HttpStatus.OK, 'Success', variant);
    }

    @Get('/by-product/:productId')
    async getVariantsByProductId(
        @Param('productId', ParseIntPipe) productId: number,
    ) {
        const variants =
            await this.productVariantService.findVariantsByProductId(productId);

        return new ApiResponse(HttpStatus.OK, 'Success', variants);
    }

    @Get('/by-sku/:sku')
    async getVariantBySku(@Param('sku') sku: string) {
        const variant = await this.productVariantService.findVariantBySku(sku);

        if (!variant) {
            return new ApiResponse(
                HttpStatus.NOT_FOUND,
                'Variant not found',
                null,
            );
        }

        return new ApiResponse(HttpStatus.OK, 'Success', variant);
    }

    @Post('/admin/create')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product_variant.create_product_variant.name)
    async createVariant(@Body() createDto: ReqCreateProductVariantDto) {
        const variant =
            await this.productVariantService.createVariant(createDto);

        return new ApiResponse(
            HttpStatus.CREATED,
            'Product variant created successfully',
            variant,
        );
    }

    @Put('/admin/update/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product_variant.update_product_variant.name)
    async updateVariant(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateDto: ReqUpdateProductVariantDto,
    ) {
        const variant = await this.productVariantService.updateVariant(
            id,
            updateDto,
        );

        return new ApiResponse(
            HttpStatus.OK,
            'Product variant updated successfully',
            variant,
        );
    }

    @Delete('/admin/delete/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product_variant.delete_product_variant.name)
    async deleteVariant(@Param('id', ParseIntPipe) id: number) {
        await this.productVariantService.deleteVariant(id);

        return new ApiResponse(
            HttpStatus.OK,
            'Product variant deleted successfully',
            null,
        );
    }

    @Put('/admin/update-stock/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product_variant.update_product_variant.name)
    async updateStock(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: UpdateStockDto,
    ) {
        const variant = await this.productVariantService.updateStock(
            id,
            body.quantity,
            body.operation,
        );

        return new ApiResponse(
            HttpStatus.OK,
            'Stock updated successfully',
            variant,
        );
    }

    // Admin endpoints
    @Get('/admin/get-all')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.product_variant.view_product_variants.name)
    async getAllForAdmin(
        @Query() q: PaginationQuery,
        @Query() filter: ProductVariantFilterDto,
    ) {
        const result = await this.productVariantService.findVariantsWithFilter(
            filter,
            q,
        );

        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Get('/admin/get-detail/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(
        PERMISSIONS_KEY.product_variant.view_detail_product_variant.name,
    )
    async getVariantByIdForAdmin(@Param('id', ParseIntPipe) id: number) {
        const variant = await this.productVariantService.findOneOrThrow(id, {
            relations: {
                product: {
                    category: true,
                },
            },
        });

        return new ApiResponse(HttpStatus.OK, 'Success', variant);
    }
}
