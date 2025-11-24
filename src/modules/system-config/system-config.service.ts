import { BaseService } from '@/base/service.base';
import { SystemConfig } from '@/entities/system-config.entity';
import { ReqUpdateConfigDto } from '@/modules/system-config/dto/req-update-config.dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class SystemConfigService extends BaseService<SystemConfig> {
    constructor(
        @InjectRepository(SystemConfig)
        private readonly repo: Repository<SystemConfig>,
    ) {
        super(repo);
    }

    async getAllConfigFormatted() {
        const res = await this.repo.find();
        if (!res) return null;

        const formatted = new Map<string, string>();

        for (const item of res) {
            formatted.set(item.key, item.value);
        }

        return Object.fromEntries(formatted);
    }

    async updateConfig(reqBody: ReqUpdateConfigDto) {
        const configs: SystemConfig[] = [];

        for (const key in reqBody) {
            const config = await this.findOneBy({
                key,
            });

            if (!config) continue;

            config.value = reqBody[key];

            configs.push(config);
        }

        await this.repo.save(configs);
    }
}
