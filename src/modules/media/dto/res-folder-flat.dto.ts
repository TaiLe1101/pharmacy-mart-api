import { Expose } from 'class-transformer';

export class ResFolderFlatDto {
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
    depth: number;

    @Expose()
    path: string;
}
