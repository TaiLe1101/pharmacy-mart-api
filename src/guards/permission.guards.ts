import { PERMISSIONS_KEY } from '@/decorators/permission.decorator';
import { SystemUser } from '@/entities/system-user.entity';
import { PermissionService } from '@/modules/permission/permission.service';
import { RolePermissionService } from '@/modules/role-permission/role-permission.service';
import { UserRoleService } from '@/modules/user-role/user-role.service';
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionsGuard implements CanActivate {
    constructor(
        private reflector: Reflector,
        private readonly userRoleService: UserRoleService,
        private readonly rolePermissionService: RolePermissionService,
        private readonly permissionService: PermissionService,
    ) {}

    async canActivate(context: ExecutionContext) {
        const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
            PERMISSIONS_KEY,
            [context.getHandler(), context.getClass()],
        );
        // Early return if no permissions required
        if (!requiredPermissions?.length) {
            return true;
        }

        const { user }: { user: SystemUser } = context
            .switchToHttp()
            .getRequest();
        if (!user?.id) {
            return false;
        }

        if (
            user.username?.toUpperCase() === 'ROOT' ||
            user.username?.toUpperCase() === 'DEV' ||
            user.username?.toUpperCase() === 'DEV2'
        ) {
            return true;
        }

        // Get all user roles in one query
        const userRoles = await this.userRoleService.findByUserId(user.id);
        if (!userRoles?.length) {
            return false;
        }

        // Extract role IDs
        const roleIds = userRoles.map((role) => role.roleId);
        // Get all role permissions in one query instead of multiple queries
        const rolePermissions =
            await this.rolePermissionService.findByRoleIds(roleIds);
        if (!rolePermissions?.length) {
            return false;
        }

        // Create a Set of permission IDs for O(1) lookup
        const permissionIds = new Set(
            rolePermissions.map((rp) => rp.permissionId),
        );

        // Get only relevant permissions
        const permissions = await this.permissionService.findByIds(
            Array.from(permissionIds),
        );
        // Create a Set of permission names for O(1) lookup
        const userPermissionNames = new Set(permissions.map((p) => p.name));

        // Check if user has any of the required permissions
        return requiredPermissions.some((permission) =>
            userPermissionNames.has(permission),
        );
    }
}
