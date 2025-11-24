import { PaginationMeta } from '@/classes/pagination-meta';

export interface PaginatedResponse<T> {
    result: T[];
    meta: PaginationMeta;
}
