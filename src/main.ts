import {
    INestApplication,
    UnprocessableEntityException,
    ValidationPipe,
} from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ValidationError } from 'class-validator';
import * as cookieParser from 'cookie-parser';

import { AppModule } from '@/app.module';
import { ErrorMiddleware } from '@/middlewares/error/error.middleware';
import { ConfigService } from '@nestjs/config';
import { IoAdapter } from '@nestjs/platform-socket.io';
import * as bodyParser from 'body-parser';
import { I18nContext, I18nMiddleware } from 'nestjs-i18n';

/**
 * CustomIoAdapter
 *
 * Bộ chuyển đổi tùy chỉnh cho WebSocket để áp dụng cài đặt CORS
 * Cho phép kết nối từ nhiều nguồn khác nhau và hỗ trợ xác thực
 */
class CustomIoAdapter extends IoAdapter {
    /**
     * Tạo máy chủ Socket.IO với cấu hình CORS
     *
     * @param port - Cổng để lắng nghe
     * @param options - Tùy chọn cấu hình khác
     * @returns Đối tượng máy chủ Socket.IO
     */
    createIOServer(port: number, options?: any): any {
        const server = super.createIOServer(port, {
            ...options,
            cors: {
                origin: '*', // Cho phép tất cả các nguồn kết nối
                methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
                credentials: true, // Cho phép gửi cookie qua CORS
                allowedHeaders: [
                    'Authorization',
                    'Content-Type',
                    'Accept',
                    'X-Requested-With',
                ],
                preflightContinue: false,
            },
            allowEIO3: true, // Hỗ trợ Socket.IO v3 và v4
            transports: ['websocket', 'polling'], // Ưu tiên websocket, sử dụng polling nếu cần
            pingTimeout: 60000, // Tăng thời gian chờ ping
            pingInterval: 25000, // Điều chỉnh khoảng thời gian ping
            cookie: false, // Tắt cookie mặc định để tránh vấn đề với CORS
            connectTimeout: 45000, // Tăng thời gian chờ kết nối
            maxHttpBufferSize: 1e7, // Tăng kích thước buffer
        });

        // Thêm trình xử lý lỗi kết nối
        server.on('connection_error', (err) => {
            console.error('Socket.IO connection error:', err);
        });

        return server;
    }
}

async function bootstrap() {
    const app: INestApplication<any> = await NestFactory.create(AppModule);

    const configService = app.get(ConfigService);

    // Thiết lập WebSocket adapter để hỗ trợ kết nối Socket.IO
    app.useWebSocketAdapter(new CustomIoAdapter(app));

    // Increase payload size limit - MUST be before CORS
    app.use(bodyParser.json({ limit: '10mb' }));
    app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));
    app.use(bodyParser.raw({ limit: '10mb' }));

    app.enableCors({
        origin: true,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: [
            'Content-Type',
            'Authorization',
            'Accept',
            'X-Requested-With',
        ],
        maxAge: 86400,
    });
    app.use(I18nMiddleware);
    app.use(cookieParser());
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
        new ValidationPipe({
            exceptionFactory: (errors: ValidationError[]) => {
                const messages = errors.map(() => {
                    return I18nContext.current()?.t('t.common.invalidInput');
                });
                return new UnprocessableEntityException(messages[0]);
            },
            transform: true,
        }),
    );

    const errorMiddleware = new ErrorMiddleware();
    app.use(errorMiddleware.use.bind(errorMiddleware));

    await app.listen(configService.get<number>('PORT') || 3000);
    console.log(`Application is running on: ${await app.getUrl()}`);
    console.log('WebSocket server initialized');
}

// eslint-disable-next-line @typescript-eslint/no-floating-promises
bootstrap();
