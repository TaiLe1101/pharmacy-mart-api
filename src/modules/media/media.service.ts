import { MediaFolder } from '@/entities/media-folder.entity';
import { MediaFile } from '@/entities/media_file.entity';
import { SystemUser } from '@/entities/system-user.entity';
import { ApiErrorException } from '@/exceptions/api-error.exception';
import { CloudService } from '@/modules/cloud/cloud.service';
import { ReqCreateFolderDto } from '@/modules/media/dto/req-create-folder.dto';
import { ResFolderFlatDto } from '@/modules/media/dto/res-folder-flat.dto';
import { ResFolderTreeDto } from '@/modules/media/dto/res-folder-tree.dto';
import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import * as _ from 'lodash';
import { IsNull, Repository } from 'typeorm';

@Injectable()
export class MediaService {
    constructor(
        @InjectRepository(MediaFolder)
        private readonly mediaFolderRepo: Repository<MediaFolder>,

        @InjectRepository(MediaFile)
        private readonly mediaFileRepo: Repository<MediaFile>,

        @InjectRepository(SystemUser)
        private readonly systemUserRepo: Repository<SystemUser>,

        private readonly cloudService: CloudService,
    ) {}

    async getFolderContents(userId: number, folderId?: number) {
        const user = await this.systemUserRepo.findOne({
            where: { id: userId },
        });

        if (!user)
            throw new ApiErrorException(
                'User không tồn tại',
                HttpStatus.NOT_FOUND,
            );

        const where = folderId ? { id: folderId } : { parentId: IsNull() }; // Root nếu null

        const folder = await this.mediaFolderRepo.findOne({
            where,
            relations: {
                children: true,
                files: true,
            },
        });

        if (!folderId && !folder)
            throw new ApiErrorException(
                'Folder không tồn tại',
                HttpStatus.NOT_FOUND,
            );

        if (!folderId) {
            const rootFolders = await this.mediaFolderRepo.find({
                where: { parentId: IsNull() }, // All roots, ignore owner
                relations: ['children', 'files'],
            });
            return {
                folders: rootFolders.flatMap((f) => f.children || []),
                files: rootFolders.flatMap((f) => f.files || []),
            };
        }

        return { folders: folder?.children || [], files: folder?.files || [] };
    }

    async createFolder(userId: number, reqBody: ReqCreateFolderDto) {
        const user = await this.systemUserRepo.findOne({
            where: { id: userId },
        });
        if (!user)
            throw new ApiErrorException(
                'User không tồn tại',
                HttpStatus.NOT_FOUND,
            );

        if (reqBody.parentId) {
            const parent = await this.mediaFolderRepo.findOne({
                where: { id: reqBody.parentId },
            });
            if (!parent) throw new ApiErrorException('Parent not found');
        }

        const folder = this.mediaFolderRepo.create({
            name: reqBody.name,
            parentId: reqBody.parentId,
            ownerId: userId,
        });

        return await this.mediaFolderRepo.save(folder);
    }

    // Upload: Tương tự, full quyền
    async uploadFile(
        file: Express.Multer.File,
        folderId: number,
        userId: number,
    ) {
        const user = await this.systemUserRepo.findOne({
            where: { id: userId },
        });
        if (!user)
            throw new ApiErrorException(
                'User không tồn tại',
                HttpStatus.NOT_FOUND,
            );

        const folder = await this.mediaFolderRepo.findOne({
            where: { id: folderId },
        });

        if (!folder)
            throw new ApiErrorException(
                'Folder không tồn tại',
                HttpStatus.NOT_FOUND,
            );

        const responseUploadImage = await this.cloudService.uploadImage(file); // Cloudinary

        const newFile = this.mediaFileRepo.create({
            name: file.originalname,
            url: responseUploadImage.url,
            mimeType: file.mimetype,
            size: file.size,
            folderId,
            ownerId: userId,
            publicId: responseUploadImage.public_id,
        });
        return await this.mediaFileRepo.save(newFile);
    }

    async deleteFolder(folderId: number) {
        const res = await this.mediaFolderRepo.delete({
            id: folderId,
        });

        return res;
    }

    async deleteFile(fileId: number) {
        const currentFile = await this.mediaFileRepo.findOne({
            where: {
                id: fileId,
            },
        });

        if (!currentFile) {
            throw new ApiErrorException('File not exist', HttpStatus.NOT_FOUND);
        }

        await this.cloudService.deleteFile(currentFile.publicId);

        const res = await this.mediaFileRepo.remove(currentFile);

        return res;
    }

    async getFolders(userId: number) {
        const user = await this.systemUserRepo.findOne({
            where: { id: userId },
        });

        if (!user)
            throw new ApiErrorException(
                'User không tồn tại',
                HttpStatus.NOT_FOUND,
            );

        const folders = await this.mediaFolderRepo.find({
            where: { parentId: IsNull() }, // All roots, ignore owner
            relations: ['children', 'files'],
        });

        return folders;
    }

    /**
     * Lấy tất cả folders dưới dạng cây đệ quy
     * Cách 1: Sử dụng đệ quy để load từng cấp (tốt cho cây nhỏ)
     */
    async getAllFoldersRecursive(): Promise<ResFolderTreeDto[]> {
        // Lấy các folder root
        const rootFolders = await this.mediaFolderRepo.find({
            where: { parentId: IsNull() },
        });

        // Đệ quy load children cho mỗi folder
        const buildTree = async (folder: MediaFolder): Promise<MediaFolder> => {
            const children = await this.mediaFolderRepo.find({
                where: { parentId: folder.id },
            });

            if (children.length > 0) {
                folder.children = await Promise.all(
                    children.map((child) => buildTree(child)),
                );
            } else {
                folder.children = [];
            }

            return folder;
        };

        const treeData = await Promise.all(
            rootFolders.map((folder) => buildTree(folder)),
        );

        // Convert sang DTO
        return plainToInstance(ResFolderTreeDto, treeData, {
            excludeExtraneousValues: true,
        });
    }

    /**
     * Lấy tất cả folders dưới dạng cây đệ quy
     * Cách 2: Load tất cả folders một lần rồi build tree (hiệu quả hơn với DB lớn)
     */
    async getAllFolders(): Promise<ResFolderTreeDto[]> {
        // Lấy tất cả folders trong 1 query
        const allFolders = await this.mediaFolderRepo.find({
            order: { id: 'ASC' },
        });

        // Khởi tạo children array cho tất cả folders
        allFolders.forEach((folder) => {
            folder.children = [];
        });

        // Tạo map để tra cứu nhanh
        const folderMap = _.keyBy(allFolders, 'id');

        // Build tree structure sử dụng lodash
        allFolders.forEach((folder) => {
            if (folder.parentId !== null && folderMap[folder.parentId]) {
                // Thêm folder vào children của parent
                folderMap[folder.parentId].children.push(folder);
            }
        });

        // Lấy các root folders (parentId = null) sử dụng lodash
        const rootFolders = _.filter(allFolders, { parentId: null });

        // Convert sang DTO
        return plainToInstance(ResFolderTreeDto, rootFolders, {
            excludeExtraneousValues: true,
        });
    }

    /**
     * Lấy tất cả folders dưới dạng flat array với thông tin depth
     * Hữu ích cho việc hiển thị danh sách dropdown hoặc breadcrumb
     */
    async getAllFoldersFlat(): Promise<ResFolderFlatDto[]> {
        const allFolders = await this.mediaFolderRepo.find({
            order: { id: 'ASC' },
        });

        // Tạo map để tra cứu nhanh bằng lodash
        const folderMap = _.keyBy(allFolders, 'id');

        // Calculate depth cho mỗi folder
        const calculateDepth = (
            folderId: number,
            visited = new Set<number>(),
        ): number => {
            if (visited.has(folderId)) return 0; // Tránh vòng lặp
            visited.add(folderId);

            const folder = folderMap[folderId];
            if (!folder || folder.parentId === null) return 0;

            return 1 + calculateDepth(folder.parentId, visited);
        };

        // Build path cho mỗi folder
        const buildPath = (
            folderId: number,
            visited = new Set<number>(),
        ): string => {
            if (visited.has(folderId)) return '';
            visited.add(folderId);

            const folder = folderMap[folderId];
            if (!folder) return '';

            if (folder.parentId === null) {
                return folder.name;
            }

            const parentPath = buildPath(folder.parentId, visited);
            return parentPath ? `${parentPath}/${folder.name}` : folder.name;
        };

        // Map dữ liệu và thêm depth + path
        const foldersWithMeta = allFolders.map((folder) => ({
            ...folder,
            depth: calculateDepth(folder.id),
            path: buildPath(folder.id),
        }));

        // Sắp xếp theo path để dễ đọc hơn (sử dụng lodash)
        const sortedFolders = _.orderBy(foldersWithMeta, ['path'], ['asc']);

        // Convert sang DTO
        return plainToInstance(ResFolderFlatDto, sortedFolders, {
            excludeExtraneousValues: true,
        });
    }
}
