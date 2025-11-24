import {
    BadRequestException,
    Controller,
    Delete,
    FileTypeValidator,
    HttpStatus,
    MaxFileSizeValidator,
    Param,
    ParseFilePipe,
    Post,
    UploadedFile,
    UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiResponse } from 'src/classes/api-response.class';
import { CloudService } from './cloud.service';

@Controller('cloud')
export class CloudController {
    constructor(private readonly cloudService: CloudService) {}

    @Post('upload')
    @UseInterceptors(
        FileInterceptor('file', {
            limits: {
                fileSize: 10 * 1024 * 1024, // 10MB
            },
        }),
    )
    async uploadImage(
        @UploadedFile(
            new ParseFilePipe({
                validators: [
                    new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 10 }), // 10MB
                    new FileTypeValidator({ fileType: /(jpg|jpeg|png|webp)$/ }),
                ],
            }),
        )
        file: Express.Multer.File,
    ) {
        try {
            const result = await this.cloudService.uploadImage(file);
            return new ApiResponse(
                HttpStatus.OK,
                'Image uploaded successfully',
                {
                    url: result.secure_url,
                    public_id: result.public_id,
                },
            );
        } catch (error) {
            throw new BadRequestException(
                `Failed to upload image: ${error.message}`,
            );
        }
    }

    @Delete(':publicId')
    async deleteImage(@Param('publicId') publicId: string) {
        try {
            await this.cloudService.deleteImage(publicId);
            return new ApiResponse(HttpStatus.OK, 'Image deleted successfully');
        } catch (error) {
            throw new BadRequestException(
                `Failed to delete image: ${error.message}`,
            );
        }
    }
}
