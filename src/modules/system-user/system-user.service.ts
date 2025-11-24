import { BaseService } from '@/base/service.base';
import { PaginationQuery } from '@/classes/pagination-query';
import { paginate, PaginationResult } from '@/classes/pagination-response';
import { SystemUser } from '@/entities/system-user.entity';
import { UserRole } from '@/entities/user-roles.entity';
import { ApiErrorException } from '@/exceptions/api-error.exception';
import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { DeepPartial, FindOptionsWhere, Repository } from 'typeorm';

@Injectable()
export class SystemUserService extends BaseService<SystemUser> {
    constructor(
        @InjectRepository(SystemUser)
        protected readonly repository: Repository<SystemUser>,

        @InjectRepository(UserRole)
        private readonly userRoleRepository: Repository<UserRole>,
    ) {
        super(repository);
    }

    async getAllSystemUsers(
        q: PaginationQuery,
    ): Promise<PaginationResult<SystemUser>> {
        const where: FindOptionsWhere<SystemUser> = {
            isRemoved: false,
        };

        const result = await paginate(this.repository, where, q, {
            relations: {
                userRoles: {
                    role: true,
                },
            },
        });
        return result;
    }

    async createUser(data: SystemUser, roleId: number): Promise<SystemUser> {
        const exists = await this.findByUsername(data.username);
        if (exists) {
            throw new ApiErrorException(
                'SystemUser with this email already exists',
                HttpStatus.BAD_REQUEST,
            );
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);
        data.password = hashedPassword;
        const saved = await this.repository.save(data);
        if (!saved) {
            throw new ApiErrorException(
                "Can't create SystemUser",
                HttpStatus.BAD_REQUEST,
            );
        }

        // Add role to user
        const createdUserRole = {
            userId: saved.id,
            roleId: roleId,
        } as UserRole;
        const userRole = UserRole.from(createdUserRole);
        void this.userRoleRepository.save(userRole);

        return saved;
    }

    async findByUsername(username: string): Promise<SystemUser | null> {
        const res = await this.repository.findOne({
            where: { username },
            relations: {
                userRoles: {
                    role: {
                        rolePermissions: {
                            permission: true,
                        },
                    },
                },
            },
        });
        return res;
    }

    async findByUsernameAndRegion(
        username: string,
        regionId: number,
    ): Promise<SystemUser | null> {
        const res = await this.repository.findOne({
            where: { username, regionId },
            relations: {
                userRoles: {
                    role: {
                        rolePermissions: {
                            permission: true,
                        },
                    },
                },
            },
        });
        return res;
    }

    async findById(id: number): Promise<SystemUser> {
        const res = await this.repository.findOneBy({ id });
        if (!res) {
            throw new ApiErrorException(
                'SystemUser not found',
                HttpStatus.NOT_FOUND,
            );
        }
        return res;
    }

    async updateSystemUser(
        id: number,
        data: DeepPartial<SystemUser>,
        roleId: number,
    ): Promise<SystemUser> {
        const user = await this.findById(id);
        if (!user) {
            throw new ApiErrorException(
                "Can't update SystemUser",
                HttpStatus.BAD_REQUEST,
            );
        }

        if (data.password) {
            const hashedPassword = await bcrypt.hash(data.password, 10);
            data.password = hashedPassword;
        }

        // Combine và tự động bỏ qua các giá trị undefined
        const updated = await this.repository.save(
            this.repository.merge(user, data),
        );

        //update user role
        const userRole = await this.userRoleRepository.findOneBy({
            userId: id,
            roleId: roleId,
        });
        if (!userRole) {
            const createdUserRole = {
                userId: id,
                roleId: roleId,
            } as UserRole;
            const userRole = UserRole.from(createdUserRole);
            await this.userRoleRepository.save(userRole);
        } else {
            await this.userRoleRepository.update(userRole.id, {
                roleId: roleId,
            });
        }

        if (!updated) {
            throw new ApiErrorException(
                "Can't update SystemUser",
                HttpStatus.BAD_REQUEST,
            );
        }

        return updated;
    }

    async delete(id: number): Promise<void> {
        const entity = await this.repository.delete(id);
        if (!entity) {
            throw new ApiErrorException(`Can't delete`, HttpStatus.BAD_REQUEST);
        }
    }

    async updateRefreshToken(id: number, refreshToken: string): Promise<void> {
        const user = await this.findById(id);
        if (!user) {
            throw new ApiErrorException(
                'SystemUser not found',
                HttpStatus.NOT_FOUND,
            );
        }

        await this.repository.save({
            ...user,
            refreshToken,
        });
    }

    async findUserByRefreshToken(refreshToken: string): Promise<SystemUser> {
        const res = await this.repository.findOneBy({ refreshToken });
        if (!res) {
            throw new ApiErrorException(
                'SystemUser not found',
                HttpStatus.NOT_FOUND,
            );
        }
        return res;
    }
}
