import { UserRole } from '@/entities/user-roles.entity';
import { ApiErrorException } from '@/exceptions/api-error.exception';
import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UserRoleService {
    constructor(
        @InjectRepository(UserRole)
        private readonly userRoleRepository: Repository<UserRole>,
    ) {}

    async findAll(): Promise<UserRole[]> {
        return this.userRoleRepository.find();
    }

    async findByUserId(userId: number): Promise<UserRole[]> {
        return this.userRoleRepository.find({ where: { userId } });
    }

    async checkExists(
        userId: number,
        roleId: number,
    ): Promise<UserRole | null> {
        return this.userRoleRepository.findOne({
            where: { userId, roleId },
        });
    }

    async addUserRole(userId: number, roleId: number): Promise<UserRole> {
        const userRole = this.userRoleRepository.create({
            userId,
            roleId,
        });
        return this.userRoleRepository.save(userRole);
    }

    async updateUserRole(userId: number, roleId: number) {
        const userRole = await this.userRoleRepository.findOne({
            where: { userId, roleId },
        });

        if (!userRole) {
            throw new ApiErrorException(
                'User role not found',
                HttpStatus.NOT_FOUND,
            );
        }

        const updatedRoleUser = await this.userRoleRepository.update(
            userRole.id,
            {
                userId,
                roleId,
            },
        );

        return updatedRoleUser;
    }
}
