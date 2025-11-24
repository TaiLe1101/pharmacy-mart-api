import { Expose, Type } from 'class-transformer';

export class ResFolderTreeDto {
    @Expose()
    id: number;

    @Expose()
    name: string;

    @Expose()
    parentId: number | null;

    @Expose()
    ownerId: number;

    @Expose()
    createdAt: Date;

    @Expose()
    updatedAt: Date;

    @Expose()
    @Type(() => ResFolderTreeDto)
    children: ResFolderTreeDto[];
}
