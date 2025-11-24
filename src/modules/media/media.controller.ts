import { ApiResponse } from '@/classes/api-response.class';
import { SystemUser } from '@/entities/system-user.entity';
import { JwtAuthGuard } from '@/guards/jwt-auth.guards';
import { ReqCreateFolderDto } from '@/modules/media/dto/req-create-folder.dto';
import {
    Body,
    Controller,
    Delete,
    Get,
    HttpStatus,
    Param,
    ParseIntPipe,
    Post,
    Req,
    UploadedFile,
    UseGuards,
    UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { MediaService } from './media.service';

@Controller('media')
export class MediaController {
    constructor(private readonly mediaService: MediaService) {}

    @UseGuards(JwtAuthGuard)
    @Get('admin/get-folders')
    async getFolders() {
        const res = await this.mediaService.getAllFolders();
        return new ApiResponse(HttpStatus.OK, 'Get Successfully', res);
    }

    @UseGuards(JwtAuthGuard)
    @Get('admin/get-folders-recursive')
    async getFoldersRecursive() {
        const res = await this.mediaService.getAllFoldersRecursive();
        return new ApiResponse(
            HttpStatus.OK,
            'Get folders tree successfully',
            res,
        );
    }

    @UseGuards(JwtAuthGuard)
    @Get('admin/get-folders-flat')
    async getFoldersFlat() {
        const res = await this.mediaService.getAllFoldersFlat();
        return new ApiResponse(
            HttpStatus.OK,
            'Get folders flat list successfully',
            res,
        );
    }

    @UseGuards(JwtAuthGuard)
    @Get('admin/get-contents/:folderId')
    async getContents(
        @Req() req: Request,
        @Param('folderId', ParseIntPipe) folderId: number,
    ) {
        const user = req.user as SystemUser;
        const res = await this.mediaService.getFolderContents(
            user.id,
            folderId,
        );
        return new ApiResponse(HttpStatus.OK, 'Created Successfully', res);
    }

    @UseGuards(JwtAuthGuard)
    @Post('admin/upload/:folderId')
    @UseInterceptors(FileInterceptor('file'))
    async upload(
        @UploadedFile() file: Express.Multer.File,
        @Param('folderId', ParseIntPipe) folderId: number,
        @Req() req: any,
    ) {
        const res = await this.mediaService.uploadFile(
            file,
            folderId,
            req.user.id,
        );

        return new ApiResponse(HttpStatus.OK, 'Uploaded success', res);
    }

    @UseGuards(JwtAuthGuard)
    // @Permissions(PERMISSIONS_KEY.article.view_articles.name)
    @Post('admin/create-folder')
    async createFolder(
        @Req() req: Request,
        @Body() reqBody: ReqCreateFolderDto,
    ) {
        const user = req.user as SystemUser;
        const res = await this.mediaService.createFolder(user.id, reqBody);
        return new ApiResponse(HttpStatus.OK, 'Created Successfully', res);
    }

    @UseGuards(JwtAuthGuard)
    // @Permissions(PERMISSIONS_KEY.article.view_articles.name)
    @Delete('admin/delete-folder/:folderId')
    async deleteFolder(@Param('folderId', ParseIntPipe) folderId: number) {
        const res = await this.mediaService.deleteFolder(folderId);
        return new ApiResponse(HttpStatus.OK, 'Delete Successfully', res);
    }

    @UseGuards(JwtAuthGuard)
    // @Permissions(PERMISSIONS_KEY.article.view_articles.name)
    @Delete('admin/delete-file/:fileId')
    async deleteFile(@Param('fileId', ParseIntPipe) folderId: number) {
        const res = await this.mediaService.deleteFile(folderId);
        return new ApiResponse(HttpStatus.OK, 'Delete Successfully', res);
    }
}
