import { ApiResponse } from '@/classes/api-response.class';
import { PERMISSIONS_KEY } from '@/constants';
import { Permissions } from '@/decorators/permission.decorator';
import { JwtAuthGuard } from '@/guards/jwt-auth.guards';
import { PermissionsGuard } from '@/guards/permission.guards';
import { CreateRolePermissionDto } from '@/modules/role/dto/create-role-permission.dto';
import { QueryRoleMeta } from '@/modules/role/dto/query-role-dto';
import { UpdateRolePermissionDto } from '@/modules/role/dto/update-role-permission.dto';
import {
    Body,
    Controller,
    Get,
    HttpStatus,
    Param,
    ParseIntPipe,
    Post,
    Put,
    Query,
    UseGuards,
} from '@nestjs/common';
import { RoleService } from './role.service';
import { CreateRoleDto } from '@/modules/role/dto/create-role.dto';
import { Role } from '@/entities/role.entity';

@Controller('role')
export class RoleController {
    constructor(private readonly service: RoleService) {}

    // Admin
    @Get('get-all-roles')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.role.view_roles.name)
    async getAllRoles(@Query() query: QueryRoleMeta) {
        const result = await this.service.getAllRoles(query);
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Get('get-detail-role/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.role.view_detail_role.name)
    async getDetailCategory(@Param('id', ParseIntPipe) id: number) {
        const result = await this.service.getDetailRole(id);
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Post('create')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.role.create_role_permission.name)
    async create(@Body() reqData: CreateRoleDto) {
        const data = Role.from(reqData);
        const result = await this.service.create(data);

        return new ApiResponse(HttpStatus.CREATED, 'Success', result);
    }

    @Post('create-role-permission')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.role.create_role_permission.name)
    async createRolePermission(@Body() reqData: CreateRolePermissionDto) {
        const result = await this.service.createRolePermission(reqData);
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Put('update-role-permission/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.role.update_role_permission.name)
    async updateRolePermission(
        @Param('id', ParseIntPipe) id: number,
        @Body() reqData: UpdateRolePermissionDto,
    ) {
        const result = await this.service.updateRolePermission(id, reqData);
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    // @Put('update/:id')
    // @UseGuards(JwtAuthGuard, PermissionsGuard)
    // @Permissions(PERMISSIONS_KEY.role.edit_role.name)
    // async update(
    //     @Param('id', ParseIntPipe) id: number,
    //     @Body() reqData: UpdateRoleDto,
    // ) {
    //     const data = Role.from(reqData);
    //     const result = await this.service.update(id, data);

    //     return new ApiResponse(HttpStatus.OK, 'Success', result);
    // }

    // @Delete('delete/:id')
    // @UseGuards(JwtAuthGuard, PermissionsGuard)
    // @Permissions(PERMISSIONS_KEY.role.delete_role.name)
    // async delete(@Param('id', ParseIntPipe) id: number) {
    //     await this.service.delete(id);
    //     return new ApiResponse(HttpStatus.OK, 'Success');
    // }
}
