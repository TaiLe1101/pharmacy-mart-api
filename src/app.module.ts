import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
    AcceptLanguageResolver,
    HeaderResolver,
    I18nModule,
    QueryResolver,
} from 'nestjs-i18n';
import * as path from 'path';

import { Category } from '@/entities/category.entity';
import { MediaFolder } from '@/entities/media-folder.entity';
import { MediaFile } from '@/entities/media_file.entity';
import { Permission } from '@/entities/permission.entity';
import { ProductVariant } from '@/entities/product-variant.entity';
import { Product } from '@/entities/product.entity';
import { RolePermission } from '@/entities/role-permission.entity';
import { Role } from '@/entities/role.entity';
import { SystemConfig } from '@/entities/system-config.entity';
import { SystemUser } from '@/entities/system-user.entity';
import { UserRole } from '@/entities/user-roles.entity';
import { AuthModule } from '@/modules/auth/auth.module';
import { CloudModule } from '@/modules/cloud/cloud.module';
import { TokenModule } from '@/modules/token/token.module';
import { JwtStrategyPassport } from '@/passports/jwt-strategy.passport';
import { RedisModule } from '@nestjs-modules/ioredis';
import { CategoryModule } from './modules/category/category.module';
import { MediaModule } from './modules/media/media.module';
import { PermissionModule } from './modules/permission/permission.module';
import { ProductModule } from './modules/product/product.module';
import { ProductVariantModule } from './modules/product-variant/product-variant.module';
import { RolePermissionModule } from './modules/role-permission/role-permission.module';
import { RoleModule } from './modules/role/role.module';
import { SystemConfigModule } from './modules/system-config/system-config.module';
import { SystemUserModule } from './modules/system-user/system-user.module';
import { UserRoleModule } from './modules/user-role/user-role.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        I18nModule.forRoot({
            fallbackLanguage: 'en',
            loaderOptions: {
                path: path.join(__dirname, '/i18n/'),
                watch: true,
            },
            resolvers: [
                new QueryResolver(['lang']),
                new HeaderResolver(['x-language']),
                AcceptLanguageResolver,
            ],
            logging: true,
        }),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => {
                return {
                    type: 'mysql',
                    host: configService.get<string>('DB_HOST'),
                    port: configService.get<number>('DB_PORT'),
                    username: configService.get<string>('DB_USERNAME'),
                    password: configService.get<string>('DB_PASSWORD'),
                    database: configService.get<string>('DB_DATABASE'),
                    entities: [
                        Permission,
                        Role,
                        RolePermission,
                        UserRole,
                        SystemUser,
                        SystemConfig,
                        MediaFolder,
                        MediaFile,

                        Category,
                        Product,
                        ProductVariant,
                    ],
                    synchronize: configService.get<boolean>('DB_SYNC'),
                };
            },
        }),
        RedisModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: 'single',
                options: {
                    host: configService.get<string>('REDIS_HOST'),
                    port: configService.get<number>('REDIS_PORT'),
                    db: configService.get<number>('REDIS_DB'),
                    connectTimeout: 5000,
                    enableReadyCheck: true,
                    retryStrategy: (times) => Math.min(times * 50, 2000),
                    reconnectOnError: (err) => {
                        const targetError = 'READONLY';
                        if (err.message.includes(targetError)) {
                            return true;
                        }
                        return false;
                    },
                    maxRetriesPerRequest: 3,
                },
            }),
        }),

        // Infrastructure modules
        TokenModule,

        // Core feature modules with dependencies
        AuthModule,

        // Other feature modules
        CloudModule,
        SystemUserModule,
        UserRoleModule,
        PermissionModule,
        RolePermissionModule,
        RoleModule,
        CategoryModule,
        ProductModule,
        ProductVariantModule,
        SystemConfigModule,
        MediaModule,
    ],
    providers: [JwtStrategyPassport],
})
export class AppModule {}
