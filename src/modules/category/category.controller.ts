import { ApiResponse } from '@/classes/api-response.class';
import { PaginationQuery } from '@/classes/pagination-query';
import { PERMISSIONS_KEY } from '@/constants';
import { Permissions } from '@/decorators/permission.decorator';
import { Category } from '@/entities/category.entity';
import { JwtAuthGuard } from '@/guards/jwt-auth.guards';
import { PermissionsGuard } from '@/guards/permission.guards';
import { ReqCreateCategoryDto } from '@/modules/category/dto/req-create-category.dto';
import { ReqUpdateCategoryDto } from '@/modules/category/dto/req-update-category.dto';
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
import { FindOptionsWhere } from 'typeorm';
import { CategoryService } from './category.service';

@Controller('category')
export class CategoryController {
    constructor(private readonly categoryService: CategoryService) {}

    @Get('/get-all')
    async getAll(@Query() q: PaginationQuery) {
        const whereCondition: FindOptionsWhere<Category> = {};

        const result = await this.categoryService.findWithPagination(
            whereCondition,
            q,
            {
                order: {
                    order: 'ASC',
                },
            },
        );

        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Get('/get-detail/:id')
    async getCategoryById(@Param('id', ParseIntPipe) id: number) {
        const category = await this.categoryService.findOneOrThrow(id);

        return new ApiResponse(
            HttpStatus.OK,
            'Retrieved successfully',
            category,
        );
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.category.view_categories.name)
    @Get('/admin/get-all')
    async adminGetAll(@Query() q: PaginationQuery) {
        const whereCondition: FindOptionsWhere<Category> = {};

        const result = await this.categoryService.findWithPagination(
            whereCondition,
            q,
            {
                order: {
                    order: 'ASC',
                },
            },
        );

        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.category.create_category.name)
    @Post('/admin/create')
    async createCategory(@Body() reqBody: ReqCreateCategoryDto) {
        const reqBanner = Category.from(reqBody);
        const banner = await this.categoryService.create(reqBanner);
        return new ApiResponse(
            HttpStatus.CREATED,
            'Created Successfully',
            banner,
        );
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.category.view_detail_category.name)
    @Get('/admin/get-detail/:id')
    async getCategoryByIdAdmin(@Param('id', ParseIntPipe) id: number) {
        const category = await this.categoryService.findOneOrThrow(id);

        return new ApiResponse(
            HttpStatus.OK,
            'Retrieved successfully',
            category,
        );
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.category.edit_category.name)
    @Put('/admin/update/:id')
    async updateCategory(
        @Param('id', ParseIntPipe) id: number,
        @Body() reqBody: ReqUpdateCategoryDto,
    ) {
        const reqCategory = Category.from(reqBody);
        const category = await this.categoryService.update(id, reqCategory);
        return new ApiResponse(HttpStatus.OK, 'Updated successfully', category);
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.category.delete_category.name)
    @Delete('/admin/delete/:id')
    async deleteCategory(@Param('id', ParseIntPipe) id: number) {
        await this.categoryService.remove(id);
        return new ApiResponse(HttpStatus.OK, 'Deleted successfully', null);
    }
}
