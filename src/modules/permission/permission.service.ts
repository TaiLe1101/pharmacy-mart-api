import { PERMISSIONS_KEY } from '@/constants';
import { Permission } from '@/entities/permission.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { flatMap, values } from 'lodash';
import { Repository } from 'typeorm';

@Injectable()
export class PermissionService {
    constructor(
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    async findAll(): Promise<Permission[]> {
        return this.permissionRepository.find();
    }

    async findByIds(ids: number[]): Promise<Permission[]> {
        return this.permissionRepository.findByIds(ids);
    }

    async getPermissionByRoleId(roleId: number): Promise<Permission[]> {
        return this.permissionRepository
            .createQueryBuilder('permission')
            .innerJoin('permission.roles', 'role')
            .where('role.id = :roleId', { roleId })
            .getMany();
    }

    async createPermission(data: Permission) {
        const permission = this.permissionRepository.create(data);
        return this.permissionRepository.save(permission);
    }
    private flattenPermissions(permissionsObj: typeof PERMISSIONS_KEY): any[] {
        return flatMap(values(permissionsObj), values);
    }

    async refreshPermission() {
        const permissions = this.flattenPermissions(PERMISSIONS_KEY);

        // Get existing permissions from database
        const existingPermissions = await this.findAll();
        const existingPermissionNamesDB = existingPermissions.map(
            (permission) => permission.name,
        );

        const existingPermissionNamesSystem = permissions.map(
            (permission) => permission.name,
        );

        // Check for new permissions
        const newPermissions = permissions.filter(
            (permission) =>
                !existingPermissionNamesDB.includes(permission.name),
        );
        // Check for removed permissions
        const removedPermissions = existingPermissions.filter(
            (permission) =>
                !existingPermissionNamesSystem.includes(permission.name),
        );
        // Check for updated permissions
        const updatedPermissions = existingPermissions.filter((permission) => {
            const systemPermission = permissions.find(
                (sysPermission) => sysPermission.name === permission.name,
            );
            return (
                systemPermission &&
                (systemPermission.desc !== permission.desc ||
                    systemPermission.groupName !== permission.groupName)
            );
        });
        // Save new permissions to database
        if (newPermissions.length > 0) {
            await this.permissionRepository.save(newPermissions);
        }
        // Remove permissions from database
        if (removedPermissions.length > 0) {
            await this.permissionRepository.remove(removedPermissions);
        }
        // Update existing permissions in database
        if (updatedPermissions.length > 0) {
            for (const permission of updatedPermissions) {
                const systemPermission = permissions.find(
                    (sysPermission) => sysPermission.name === permission.name,
                );
                if (systemPermission) {
                    permission.desc = systemPermission.desc;
                    permission.groupName = systemPermission.groupName;
                }
            }
            await this.permissionRepository.save(updatedPermissions);
        }

        // Return the updated permissions
        const updatedPermissionsFromDB = await this.findAll();

        return {
            permissions: updatedPermissionsFromDB,
        };
    }
}
