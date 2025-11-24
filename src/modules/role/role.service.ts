import { BaseService } from '@/base/service.base';
import { Role } from '@/entities/role.entity';
import { ApiErrorException } from '@/exceptions/api-error.exception';
import { RolePermissionService } from '@/modules/role-permission/role-permission.service';
import { CreateRolePermissionDto } from '@/modules/role/dto/create-role-permission.dto';
import { QueryRoleMeta } from '@/modules/role/dto/query-role-dto';
import { UpdateRolePermissionDto } from '@/modules/role/dto/update-role-permission.dto';
import { UserRoleService } from '@/modules/user-role/user-role.service';
import { forwardRef, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class RoleService extends BaseService<Role> {
    constructor(
        @InjectRepository(Role)
        protected readonly repository: Repository<Role>,

        @Inject(forwardRef(() => UserRoleService))
        private readonly userRoleService: UserRoleService,

        @Inject(forwardRef(() => RolePermissionService))
        private readonly rolePermissionService: RolePermissionService,
    ) {
        super(repository);
    }

    async getAllRoles(query: QueryRoleMeta) {
        const { page = 1, limit = 10, q } = query;
        const queryBuilder = this.repository
            .createQueryBuilder('role')
            .leftJoinAndSelect('role.rolePermissions', 'rolePermissions')
            .leftJoinAndSelect('rolePermissions.permission', 'permission');

        // Thêm điều kiện tìm kiếm nếu có q
        if (q) {
            queryBuilder.where('role.name LIKE :searchTerm', {
                searchTerm: `%${q}%`,
            });
        }

        const skip = (page - 1) * limit;

        const [items, total] = await queryBuilder
            .skip(skip)
            .take(limit)
            .getManyAndCount();

        return {
            result: items,
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                q: q || '',
            },
        };
    }

    async getDetailRole(roleId: number) {
        const role = await this.repository.findOne({
            where: { id: roleId },
            relations: {
                rolePermissions: {
                    permission: true,
                },
            },
        });

        if (!role) {
            throw new ApiErrorException('Role not found', HttpStatus.NOT_FOUND);
        }

        return role;
    }

    async addRoleForUser(roleId: number, userId: number) {
        const role = await this.repository.findOne({
            where: { id: roleId },
        });

        if (!role) {
            throw new ApiErrorException('Role not found', HttpStatus.NOT_FOUND);
        }

        // Check if the user already has the role
        const existingUserRole = await this.userRoleService.checkExists(
            userId,
            roleId,
        );

        if (existingUserRole) {
            throw new ApiErrorException(
                'User already has this role',
                HttpStatus.BAD_REQUEST,
            );
        }

        // Add the role to the user
        const res = await this.userRoleService.addUserRole(userId, roleId);

        return res;
    }

    async updateRoleUser(roleId: number, userId: number) {
        const role = await this.repository.findOne({
            where: { id: roleId },
        });

        if (!role) {
            throw new ApiErrorException('Role not found', HttpStatus.NOT_FOUND);
        }

        // Check if the user already has the role
        const existingUserRole = await this.userRoleService.checkExists(
            userId,
            roleId,
        );

        if (!existingUserRole) {
            throw new ApiErrorException(
                'api.message.userRoleNotFound',
                HttpStatus.NOT_FOUND,
            );
        }

        // Add the role to the user
        const res = await this.userRoleService.updateUserRole(userId, roleId);

        return res;
    }

    async createRolePermission(reqData: CreateRolePermissionDto) {
        const { name, desc, permissionIds } = reqData;

        // Check if the role already exists
        const existingRole = await this.repository.findOne({
            where: { name },
        });

        if (existingRole) {
            throw new ApiErrorException(
                'api.message.roleAlreadyExists',
                HttpStatus.BAD_REQUEST,
            );
        }

        // Create a new role
        const newRole = this.repository.create({
            name,
            desc,
        });

        // Save the new role to the database
        const savedRole = await this.repository.save(newRole);

        // Associate permissions with the role
        if (permissionIds && permissionIds.length > 0) {
            await this.rolePermissionService.createRolePermission(
                savedRole.id,
                permissionIds,
            );
        }

        return savedRole;
    }

    async updateRolePermission(id: number, reqData: UpdateRolePermissionDto) {
        const { name, desc, permissionIds } = reqData;

        // Check if the role already exists
        const existingRole = await this.repository.findOne({
            where: { id },
        });

        if (!existingRole) {
            throw new ApiErrorException(
                'api.message.roleNotFound',
                HttpStatus.NOT_FOUND,
            );
        }

        // Save the new role to the database
        await this.repository.update(id, {
            name,
            desc,
        });

        // Associate permissions with the role
        if (permissionIds && permissionIds.length > 0) {
            await this.rolePermissionService.updateRolePermission(
                id,
                permissionIds,
            );
        } else {
            await this.rolePermissionService.deleteRolePermission(id);
        }
        const rolePermission = await this.repository.findOne({
            where: { id },
            relations: {
                rolePermissions: {
                    permission: true,
                },
            },
        });
        return rolePermission;
    }
}
