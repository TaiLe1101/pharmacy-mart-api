import { SystemUser } from '@/entities/system-user.entity';
import { PermissionService } from '@/modules/permission/permission.service';
import { SystemUserService } from '@/modules/system-user/system-user.service';
import { UserRoleService } from '@/modules/user-role/user-role.service';
import { forwardRef, HttpStatus, Inject, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { I18nContext, I18nService } from 'nestjs-i18n';
import { ApiErrorException } from 'src/exceptions/api-error.exception';
import { TokenService } from 'src/modules/token/token.service';

@Injectable()
export class AuthService {
    constructor(
        @Inject(forwardRef(() => TokenService))
        private readonly tokenService: TokenService,

        @Inject(forwardRef(() => SystemUserService))
        private readonly systemUserService: SystemUserService,

        @Inject(forwardRef(() => UserRoleService))
        private readonly userRoleService: UserRoleService,

        @Inject(forwardRef(() => PermissionService))
        private readonly permissionService: PermissionService,

        private readonly i18nService: I18nService,
    ) {}

    async systemLogin(reqBody: SystemUser) {
        const lang = I18nContext.current()?.lang || 'en';
        const SPECIAL_USERNAMES = ['ROOT', 'DEV'];

        const user = await this.systemUserService.findByUsername(
            reqBody.username,
        );

        if (!user) {
            throw new ApiErrorException(
                this.i18nService.t('t.auth.invalidCredentials', { lang }),
                HttpStatus.UNAUTHORIZED,
            );
        }

        const isPasswordValid = await bcrypt.compare(
            reqBody.password,
            user.password,
        );

        if (!isPasswordValid) {
            throw new ApiErrorException(
                this.i18nService.t('t.auth.invalidCredentials', { lang }),
                HttpStatus.UNAUTHORIZED,
            );
        }

        user.password = '';
        user.refreshToken = '';

        const roles = user.userRoles.map((userRole) => {
            return userRole.role;
        });

        const permissions = roles.map((role) => {
            return role.rolePermissions.map((rolePermission) => {
                return rolePermission.permission;
            });
        });

        roles.forEach((role) => {
            role.rolePermissions = [];
        });

        const [accessToken, refreshToken] = this.tokenService.generateToken({
            payload: {
                sub: {
                    id: user.id,
                    type: 'system',
                },
            },
        });

        await this.systemUserService.updateRefreshToken(user.id, refreshToken);
        let permissionSpecial;
        const isSpecialUser = SPECIAL_USERNAMES.includes(
            user.username?.toUpperCase(),
        );
        if (isSpecialUser) {
            const permissionDb = await this.permissionService.findAll();
            permissionSpecial = permissionDb.map((p) => ({
                name: p.name,
            }));
        }

        user.userRoles = [];

        return {
            token: { accessToken, refreshToken },
            info: {
                user,
                roles,
                permissions: isSpecialUser
                    ? permissionSpecial
                    : permissions.flat(),
            },
        };
    }

    async refreshTokenSystem(userId: number, refreshToken: string) {
        const user =
            await this.systemUserService.findUserByRefreshToken(refreshToken);

        if (!user) {
            throw new ApiErrorException(
                'Token làm mới không hợp lệ',
                HttpStatus.UNAUTHORIZED,
            );
        }

        if (user.id !== userId) {
            throw new ApiErrorException(
                'Người dùng không hợp lệ',
                HttpStatus.UNAUTHORIZED,
            );
        }

        const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
            this.tokenService.refreshToken(refreshToken);

        await this.systemUserService.updateRefreshToken(
            user.id,
            newRefreshToken,
        );

        const responseUser = SystemUser.from(user);

        return {
            token: {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
            },
            user: responseUser,
        };
    }

    async systemLogout(userId: number) {
        await this.systemUserService.updateRefreshToken(userId, '');
    }
}
