import { COOKIE_KEY } from '@/constants';
import { SystemUser } from '@/entities/system-user.entity';
import { JwtAuthGuard } from '@/guards/jwt-auth.guards';
import { SystemUserLoginDto } from '@/modules/system-user/dto/system-user-login.dto';
import {
    Body,
    Controller,
    HttpStatus,
    Post,
    Req,
    Res,
    UseGuards,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { I18n, I18nContext } from 'nestjs-i18n';
import { ApiResponse } from 'src/classes/api-response.class';
import { AuthService } from 'src/modules/auth/auth.service';
import { RefreshTokenDto } from 'src/modules/auth/dto/refresh-token.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('system-login')
    async systemLogin(
        @Body() reqBody: SystemUserLoginDto,
        @Res() res: Response,
        @I18n() i18n: I18nContext,
    ) {
        const data = SystemUser.from(reqBody);
        const result = await this.authService.systemLogin(data);
        return res
            .cookie(COOKIE_KEY.REFRESH_TOKEN, result.token.refreshToken, {
                httpOnly: true,
                secure: true,
                sameSite: 'none',
            })
            .json(
                new ApiResponse(
                    HttpStatus.OK,
                    i18n.t('t.auth.loginSuccess'),
                    result,
                ),
            );
    }

    @Post('refresh-system')
    async refreshTokenSystem(
        @Req() req: Request,
        @Res() res: Response,
        @Body() reqData: RefreshTokenDto,
    ) {
        const { userId } = reqData;
        const refreshToken = req.cookies[COOKIE_KEY.REFRESH_TOKEN];

        const result = await this.authService.refreshTokenSystem(
            userId,
            refreshToken,
        );

        return res
            .cookie(COOKIE_KEY.REFRESH_TOKEN, result.token.refreshToken, {
                httpOnly: true,
                secure: true,
                sameSite: 'none',
            })
            .json(
                new ApiResponse(
                    HttpStatus.OK,
                    'Làm mới token thành công',
                    result,
                ),
            );
    }

    @UseGuards(JwtAuthGuard)
    @Post('system-logout')
    async systemLogout(@Req() request: Request, @Res() response: Response) {
        const user = request.user as SystemUser;
        await this.authService.systemLogout(user.id);
        return response
            .cookie(COOKIE_KEY.REFRESH_TOKEN, '', {
                httpOnly: true,
                secure: true,
                sameSite: 'none',
            })
            .json(
                new ApiResponse(
                    HttpStatus.OK,
                    'api.auth.messages.success.systemLogout',
                ),
            );
    }
}
