import { RolePermission } from '@/entities/role-permission.entity';
import { ApiErrorException } from '@/exceptions/api-error.exception';
import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, Repository } from 'typeorm';

@Injectable()
export class RolePermissionService {
    constructor(
        @InjectRepository(RolePermission)
        private readonly repository: Repository<RolePermission>,
        private dataSource: DataSource,
    ) {}

    async findByRoleId(roleId: number): Promise<any[]> {
        return this.repository.find({
            where: { roleId },
        });
    }

    async findByRoleIds(roleIds: number[]): Promise<any[]> {
        return this.repository.find({
            where: { roleId: In(roleIds) },
        });
    }

    async createRolePermission(
        roleId: number,
        permissionIds: number[],
    ): Promise<RolePermission[]> {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const rolePermissions = permissionIds.map((permissionId) => ({
                roleId,
                permissionId,
            }));

            const result = await queryRunner.manager.save(
                RolePermission,
                rolePermissions,
            );
            await queryRunner.commitTransaction();
            return result;
        } catch (error) {
            console.error('Error creating role permissions:', error);
            await queryRunner.rollbackTransaction();
            throw new ApiErrorException(
                'Error creating role permissions',
                HttpStatus.BAD_REQUEST,
            );
        } finally {
            await queryRunner.release();
        }
    }

    async updateRolePermission(
        roleId: number,
        permissionIds: number[],
    ): Promise<RolePermission[]> {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            // Xóa các quyền cũ
            await queryRunner.manager.delete(RolePermission, { roleId });

            // Tạo các quyền mới
            const rolePermissions = permissionIds.map((permissionId) => ({
                roleId,
                permissionId,
            }));

            const result = await queryRunner.manager.save(
                RolePermission,
                rolePermissions,
            );
            await queryRunner.commitTransaction();
            return result;
        } catch (error) {
            console.error('Error updating role permissions:', error);
            await queryRunner.rollbackTransaction();
            throw new ApiErrorException(
                'Error updating role permissions',
                HttpStatus.BAD_REQUEST,
            );
        } finally {
            await queryRunner.release();
        }
    }

    async deleteRolePermission(roleId: number): Promise<void> {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            await queryRunner.manager.delete(RolePermission, { roleId });
            await queryRunner.commitTransaction();
        } catch (error) {
            console.error('Error deleting role permissions:', error);
            await queryRunner.rollbackTransaction();
            throw new ApiErrorException(
                'Error deleting role permissions',
                HttpStatus.BAD_REQUEST,
            );
        } finally {
            await queryRunner.release();
        }
    }
}
