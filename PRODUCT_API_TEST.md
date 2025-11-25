# Product API Test Endpoints

## Public Endpoints

### Get All Products
```
GET /product/get-all?page=1&limit=10
```

### Get All Products with Filter
```
GET /product/get-all?page=1&limit=10&categoryId=1&search=insulin
```

### Get Product by ID
```
GET /product/get-detail/1
```

### Get Product by Slug
```
GET /product/get-by-slug/insulin-pen-semaglutide-2-5mg
```

## Admin Endpoints (Requires Authentication)

### Get All Products (Admin)
```
GET /product/admin/get-all?page=1&limit=10
Headers: Authorization: Bearer <token>
```

### Get Product Detail (Admin)
```
GET /product/admin/get-detail/1
Headers: Authorization: Bearer <token>
```

### Create Product (Admin)
```
POST /product/admin/create
Headers: 
  Authorization: Bearer <token>
  Content-Type: application/json

Body:
{
  "slug": "insulin-pen-test",
  "name": "Test Insulin Pen",
  "shortDescription": "Test insulin pen for diabetes",
  "description": "Detailed description of test insulin pen",
  "price": 199.99,
  "thumbnailUrl": "https://example.com/thumb.jpg",
  "images": ["https://example.com/img1.jpg", "https://example.com/img2.jpg"],
  "stock": 100,
  "genericName": "Insulin",
  "brandName": "TestBrand",
  "manufacturer": "Test Pharma",
  "requiresPrescription": true,
  "storageInstruction": "Store in refrigerator",
  "generalWarning": "For diabetic patients only",
  "isActive": true,
  "categoryId": 1,
  "variants": [
    {
      "dosageStrength": "2.5mg",
      "volume": "0.5ml",
      "sku": "TEST-001",
      "name": "Test Insulin 2.5mg",
      "price": 199.99,
      "stock": 50,
      "activeIngredients": [
        {
          "name": "Insulin",
          "strength": "2.5mg"
        }
      ],
      "contraindications": "Not for type 1 diabetes",
      "warnings": "May cause hypoglycemia",
      "usageInstructions": "Inject subcutaneously",
      "pensPerBox": 4,
      "isStartingDose": true,
      "isMaintenanceDose": false
    }
  ]
}
```

### Update Product (Admin)
```
PUT /product/admin/update/1
Headers: 
  Authorization: Bearer <token>
  Content-Type: application/json

Body: (same as create, but partial updates allowed)
```

### Delete Product (Admin)
```
DELETE /product/admin/delete/1
Headers: Authorization: Bearer <token>
```

## Filter Parameters for Get All

- `search`: Search in name, genericName, brandName, manufacturer, shortDescription
- `categoryId`: Filter by category ID
- `minPrice`: Minimum price filter
- `maxPrice`: Maximum price filter
- `requiresPrescription`: true/false filter
- `isActive`: true/false (admin only)
- `genericName`: Filter by generic name (exact match)
- `brandName`: Filter by brand name (exact match)
- `manufacturer`: Filter by manufacturer (exact match)

## Pagination Parameters

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)