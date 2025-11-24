import { Controller, Get, HttpStatus } from '@nestjs/common';
import { SystemConfigService } from './system-config.service';
import { ApiResponse } from '@/classes/api-response.class';

@Controller('system-config')
export class SystemConfigController {
    constructor(private readonly systemConfigService: SystemConfigService) {}

    @Get('get-all-formatted')
    async getAllConfigFormatted() {
        const res = await this.systemConfigService.getAllConfigFormatted();

        return new ApiResponse(HttpStatus.OK, 'Success', res);
    }

    @Get('admin/get-all-formatted')
    async getAllConfigFormattedAdmin() {
        const res = await this.systemConfigService.getAllConfigFormatted();

        return new ApiResponse(HttpStatus.OK, 'Success', res);
    }
}
