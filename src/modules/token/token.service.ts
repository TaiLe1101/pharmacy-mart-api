import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { CreateToken } from 'src/modules/token/dto/create-token.dto';

@Injectable()
export class TokenService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) {}

    generateToken<T>(data: CreateToken<T>): string[] {
        const accessToken = this.jwtService.sign(data.payload || {}, {
            ...data.options,
            expiresIn: this.configService.get<string>('JWT_EXPIRES_IN'),
        });
        const refreshToken = this.jwtService.sign(data.payload || {}, {
            ...data.options,
            expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN'),
        });

        return [accessToken, refreshToken];
    }

    verifyToken(token: string): any {
        return this.jwtService.verify(token);
    }

    refreshToken(token: string) {
        const decoded = this.verifyToken(token);

        const [accessToken, refreshToken] = this.generateToken({
            payload: { sub: decoded.sub },
        });

        return { accessToken, refreshToken };
    }
}
