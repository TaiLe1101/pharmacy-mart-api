import { ApiResponse } from '@/classes/api-response.class';
import { PaginationQuery } from '@/classes/pagination-query';
import { PERMISSIONS_KEY } from '@/constants';
import { Permissions } from '@/decorators/permission.decorator';
import { SystemUser } from '@/entities/system-user.entity';
import { JwtAuthGuard } from '@/guards/jwt-auth.guards';
import { PermissionsGuard } from '@/guards/permission.guards';
import { CreateSystemUserDto } from '@/modules/system-user/dto/create-system-user.dto';
import { UpdateSystemUserDto } from '@/modules/system-user/dto/update-system-user.dto';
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
import { SystemUserService } from './system-user.service';

@Controller('system-user')
export class SystemUserController {
    constructor(private readonly service: SystemUserService) {}

    @Get()
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.system_user.view_system_users.name)
    async index(@Query() q: PaginationQuery) {
        const result = await this.service.getAllSystemUsers(q);
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Post('create')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.system_user.create_system_user.name)
    async create(@Body() reqData: CreateSystemUserDto) {
        if (reqData.regionId === -1) {
            reqData.regionId = null;
        }
        const { roleId, ...others } = reqData;

        const reqBody = SystemUser.from(others);
        const result = await this.service.createUser(reqBody, roleId);
        return new ApiResponse(
            HttpStatus.OK,
            'api.messages.systemUser.createSuccess',
            result,
        );
    }

    @Put('update/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.system_user.update_system_user.name)
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() reqData: UpdateSystemUserDto,
    ) {
        const { roleId, ...others } = reqData;
        const reqBody = SystemUser.from(others);
        const result = await this.service.updateSystemUser(
            id,
            reqBody,
            roleId!,
        );
        return new ApiResponse(HttpStatus.OK, 'Success', result);
    }

    @Get('/detail/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.system_user.view_detail_system_user.name)
    async detail(@Param('id', ParseIntPipe) id: number) {
        const result = await this.service.findById(id);
        return new ApiResponse(
            HttpStatus.OK,
            'api.messages.system_user.getDetailSuccess',
            result,
        );
    }

    @Delete('/soft-delete/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.system_user.delete_system_user.name)
    async softDelete(@Param('id', ParseIntPipe) id: number) {
        const result = await this.service.softRemove(id);
        return new ApiResponse(
            HttpStatus.OK,
            'api.messages.system_user.softDeleteSuccess',
            result,
        );
    }

    @Delete('/delete/:id')
    @UseGuards(JwtAuthGuard, PermissionsGuard)
    @Permissions(PERMISSIONS_KEY.system_user.delete_system_user.name)
    async delete(@Param('id', ParseIntPipe) id: number) {
        await this.service.delete(id);
        return new ApiResponse(
            HttpStatus.OK,
            'api.messages.system_user.deleteSuccess',
            null,
        );
    }
}
