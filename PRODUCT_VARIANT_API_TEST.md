# Product Variant API Testing Guide

## API Endpoints

### Public Endpoints

#### 1. Get All Product Variants (with pagination and filters)
```
GET /product-variant/get-all?page=1&limit=10&search=insulin&productId=1&dosageStrength=2.5mg
```

#### 2. Get Product Variant by ID
```
GET /product-variant/get-detail/1
```

#### 3. Get Variants by Product ID
```
GET /product-variant/by-product/1
```

#### 4. Get Variant by SKU
```
GET /product-variant/by-sku/INSULIN-2.5MG-001
```

### Admin Endpoints (Require Authentication & Permissions)

#### 5. Create Product Variant
```
POST /product-variant/create
Content-Type: application/json
Authorization: Bearer <access_token>

{
  "dosageStrength": "2.5mg",
  "volume": "0.5ml",
  "sku": "INSULIN-2.5MG-001",
  "name": "Insulin 2.5mg Pen",
  "price": 25.99,
  "stock": 100,
  "activeIngredients": [
    {
      "name": "Insulin",
      "strength": "2.5mg"
    }
  ],
  "excipients": "Glycerol, metacresol, phenol",
  "contraindications": "Hypersensitivity to insulin or any of the excipients",
  "warnings": "Risk of hypoglycemia",
  "usageInstructions": "Inject subcutaneously before meals",
  "pensPerBox": 5,
  "isStartingDose": true,
  "isMaintenanceDose": false,
  "productId": 1
}
```

#### 6. Update Product Variant
```
PUT /product-variant/update/1
Content-Type: application/json
Authorization: Bearer <access_token>

{
  "price": 27.99,
  "stock": 150,
  "warnings": "Risk of hypoglycemia - monitor blood glucose levels"
}
```

#### 7. Delete Product Variant
```
DELETE /product-variant/delete/1
Authorization: Bearer <access_token>
```

#### 8. Update Stock
```
PUT /product-variant/update-stock/1
Content-Type: application/json
Authorization: Bearer <access_token>

{
  "quantity": 50,
  "operation": "increase"
}
```

#### 9. Admin - Get All (with all data)
```
GET /product-variant/admin/get-all?page=1&limit=10
Authorization: Bearer <access_token>
```

#### 10. Admin - Get Detail (with full relations)
```
GET /product-variant/admin/get-detail/1
Authorization: Bearer <access_token>
```

## Filter Parameters

- `search`: Search in name, sku, dosageStrength
- `productId`: Filter by specific product
- `dosageStrength`: Filter by dosage strength
- `minPrice`, `maxPrice`: Price range filters
- `isStartingDose`: Filter starting dose variants (true/false)
- `isMaintenanceDose`: Filter maintenance dose variants (true/false)
- `inStock`: Filter variants with stock > 0 (true/false)

## Sample cURL Commands

### Create Variant
```bash
curl -X POST http://localhost:3000/product-variant/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "dosageStrength": "5mg",
    "volume": "1ml",
    "sku": "INSULIN-5MG-002", 
    "name": "Insulin 5mg Pen",
    "price": 35.99,
    "stock": 50,
    "activeIngredients": [{"name": "Insulin", "strength": "5mg"}],
    "contraindications": "Hypersensitivity",
    "productId": 1
  }'
```

### Get All Variants
```bash
curl -X GET "http://localhost:3000/product-variant/get-all?page=1&limit=5&productId=1"
```

### Update Stock
```bash
curl -X PUT http://localhost:3000/product-variant/update-stock/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{"quantity": 25, "operation": "decrease"}'
```

## Required Permissions

- `view_product_variants`: View product variants list
- `create_product_variant`: Create new product variants  
- `update_product_variant`: Update existing product variants
- `delete_product_variant`: Delete product variants
- `view_detail_product_variant`: View detailed product variant information

## Notes

1. All admin endpoints require valid JWT authentication
2. SKU must be unique across all variants
3. productId must reference an existing product
4. Stock operations are atomic and handle negative values (minimum 0)
5. Price should be in decimal format with 2 decimal places
6. activeIngredients is a JSON array and is required