import { HttpStatus, Injectable } from '@nestjs/common';
import { UploadApiErrorResponse, UploadApiResponse, v2 } from 'cloudinary';
import { ApiErrorException } from 'src/exceptions/api-error.exception';

@Injectable()
export class CloudService {
    constructor() {}

    async uploadImage(
        file: Express.Multer.File,
    ): Promise<UploadApiResponse | UploadApiErrorResponse> {
        if (!file || !file.buffer) {
            throw new ApiErrorException(
                'No file or invalid file buffer provided',
                HttpStatus.BAD_REQUEST,
            );
        }

        // Kiểm tra kích thước file (10MB = 10 * 1024 * 1024 bytes)
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
            throw new ApiErrorException(
                'File size exceeds 10MB limit',
                HttpStatus.BAD_REQUEST,
            );
        }

        const upload = new Promise<
            UploadApiResponse | UploadApiErrorResponse | undefined
        >((resolve, reject) => {
            // Chuyển đổi buffer thành stream và upload lên Cloudinary
            v2.uploader
                .upload_stream(
                    {
                        folder: 'idol-live',
                        resource_type: 'auto', // Tự động detect loại file
                        chunk_size: 6000000, // 6MB chunk size cho large files
                        timeout: 60000, // 60 seconds timeout
                    },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        }
                        resolve(result);
                    },
                )
                .end(file.buffer); // Dùng phương thức `end` để truyền Buffer
        });

        try {
            const result = await upload;

            if (!result) {
                throw new ApiErrorException(
                    'Failed to upload image',
                    HttpStatus.BAD_REQUEST,
                );
            }

            return result;
        } catch (error) {
            throw new ApiErrorException(
                `Failed to upload image: ${error.message}`,
                HttpStatus.BAD_REQUEST,
            );
        }
    }

    async deleteImage(publicId: string) {
        try {
            const pathDelete = 'idol-live/' + publicId;
            await v2.uploader.destroy(pathDelete);
        } catch (error) {
            throw new Error(`Failed to delete image: ${error.message}`);
        }
    }

    async uploadFile(
        file: Express.Multer.File,
        options?: {
            folder?: string;
            resourceType?: 'auto' | 'image' | 'video';
            maxSize?: number; // Override size limit nếu cần
        },
    ): Promise<UploadApiResponse | UploadApiErrorResponse> {
        if (!file || !file.buffer) {
            throw new ApiErrorException(
                'Không có file nào được tải lên',
                HttpStatus.BAD_REQUEST,
            );
        }

        const mimeType = file.mimetype || '';
        let resourceType = options?.resourceType || 'auto';
        if (resourceType === 'auto') {
            resourceType = mimeType.startsWith('video/') ? 'video' : 'image';
        }

        // Giới hạn size động dựa trên type (có thể override)
        let maxSize = options?.maxSize;
        if (!maxSize) {
            maxSize = mimeType.startsWith('video/')
                ? 100 * 1024 * 1024
                : 10 * 1024 * 1024; // 100MB cho video, 10MB cho image
        }

        if (file.size > maxSize) {
            const sizeLimit = mimeType.startsWith('video/') ? '100MB' : '10MB';
            throw new ApiErrorException(
                `File size exceeds ${sizeLimit} limit for ${resourceType}`,
                HttpStatus.BAD_REQUEST,
            );
        }

        const folder = options?.folder || 'idol-live';

        const upload = new Promise<
            UploadApiResponse | UploadApiErrorResponse | undefined
        >((resolve, reject) => {
            v2.uploader
                .upload_stream(
                    {
                        folder,
                        resource_type: resourceType,
                        chunk_size:
                            resourceType === 'video' ? 10000000 : 6000000, // 10MB chunk cho video
                        timeout: resourceType === 'video' ? 120000 : 60000, // 120s cho video
                    },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        }
                        resolve(result);
                    },
                )
                .end(file.buffer);
        });

        try {
            const result = await upload;

            if (!result) {
                throw new ApiErrorException(
                    `Failed to upload ${resourceType}`,
                    HttpStatus.BAD_REQUEST,
                );
            }

            return result;
        } catch (error) {
            throw new ApiErrorException(
                `Failed to upload ${resourceType}: ${error.message}`,
                HttpStatus.BAD_REQUEST,
            );
        }
    }

    async deleteFile(publicId: string) {
        try {
            await v2.uploader.destroy(publicId);
        } catch (error) {
            throw new Error(`Failed to delete image: ${error.message}`);
        }
    }
}
