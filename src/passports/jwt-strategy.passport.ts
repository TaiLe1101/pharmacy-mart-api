import { JwtPayload } from '@/classes/jwt-payload.class';
import { SystemUser } from '@/entities/system-user.entity';
import { ApiErrorException } from '@/exceptions/api-error.exception';
import { SystemUserService } from '@/modules/system-user/system-user.service';
import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategyPassport extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        private readonly systemUserService: SystemUserService,
        private readonly configService: ConfigService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_SECRET') || '',
        });
    }

    async validate(payload: JwtPayload) {
        try {
            const user: SystemUser = await this.systemUserService.findById(
                payload.sub.id,
            );

            if (!user) {
                throw new ApiErrorException(
                    'Unauthorized',
                    HttpStatus.UNAUTHORIZED,
                );
            }
            return user;
        } catch (error) {
            console.error('JWT error', error);
        }
    }
}
