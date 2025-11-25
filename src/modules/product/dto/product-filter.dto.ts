export class ProductFilterDto {
    search?: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    requiresPrescription?: boolean;
    isActive?: boolean;
    genericName?: string;
    brandName?: string;
    manufacturer?: string;
}
