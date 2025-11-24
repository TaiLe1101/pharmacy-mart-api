import { Injectable } from '@nestjs/common';
import { I18nContext, I18nService } from 'nestjs-i18n';

@Injectable()
export class WelcomeService {
    constructor(private readonly i18n: I18nService) {}

    // Phương thức cũ (deprecated) - giữ lại để tương thích
    getHello(): string {
        const lang = I18nContext.current()?.lang || 'vi';
        return this.i18n.t('t.HELLO', { lang });
    }
}
