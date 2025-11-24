import { ApiResponse } from '@/classes/api-response.class';
import { PERMISSIONS_KEY } from '@/constants';
import { Permissions } from '@/decorators/permission.decorator';
import { Permission } from '@/entities/permission.entity';
import { JwtAuthGuard } from '@/guards/jwt-auth.guards';
import { PermissionsGuard } from '@/guards/permission.guards';
import { CreatePermissionDto } from '@/modules/permission/dto/create-permission.dto';
import { PermissionService } from '@/modules/permission/permission.service';
import {
    Body,
    Controller,
    Get,
    HttpStatus,
    Post,
    UseGuards,
} from '@nestjs/common';

@Controller('permission')
export class PermissionController {
    constructor(private readonly service: PermissionService) {}

    @Get('get-all-permissions')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.permission.view_permissions.name)
    async getAllPermissions() {
        const result = await this.service.findAll();
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Post('create-permissions')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.permission.create_permissions.name)
    async createPermission(@Body() reqData: CreatePermissionDto) {
        const reqBody = Permission.from(reqData);
        const result = await this.service.createPermission(reqBody);
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.permission.refresh_permissions.name)
    @Get('refresh-permissions')
    async refreshPermissions() {
        const result = await this.service.refreshPermission();
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }
}
