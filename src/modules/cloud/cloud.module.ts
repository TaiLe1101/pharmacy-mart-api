import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { v2 } from 'cloudinary';
import { CloudController } from './cloud.controller';
import { CloudService } from './cloud.service';

@Module({
    imports: [ConfigModule],
    controllers: [CloudController],
    providers: [
        {
            provide: 'CLOUDINARY',
            useFactory: (configService: ConfigService) => {
                return v2.config({
                    cloud_name: configService.get('CLOUDINARY_CLOUD_NAME'),
                    api_key: configService.get('CLOUDINARY_API_KEY'),
                    api_secret: configService.get('CLOUDINARY_API_SECRET'),
                });
            },
            inject: [ConfigService],
        },
        CloudService,
    ],
    exports: [CloudService],
})
export class CloudModule {}
