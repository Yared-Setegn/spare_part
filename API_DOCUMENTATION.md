# API Documentation
## Spare Parts E-Commerce Platform

Base URL: `http://localhost:5000/api`

---

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user" // optional, defaults to "user"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "jwt_token_here",
    "refreshToken": "refresh_token_here"
  }
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "jwt_token_here",
    "refreshToken": "refresh_token_here"
  }
}
```

### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

## Product Endpoints

### Get All Products
```http
GET /api/products?page=1&limit=10&search=keyword&category=Category&minPrice=10&maxPrice=100
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search in name and category
- `category` (optional): Filter by category
- `minPrice` (optional): Minimum price filter
- `maxPrice` (optional): Maximum price filter

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "Product Name",
      "price": 100,
      "category": "Category",
      "imageUrl": "/uploads/image.jpg",
      "description": "...",
      "stock": 10,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

### Get Single Product
```http
GET /api/products/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Product Name",
    ...
  }
}
```

### Get Categories
```http
GET /api/products/categories
```

**Response:**
```json
{
  "success": true,
  "data": ["Category1", "Category2", ...]
}
```

### Create Product (Admin Only)
```http
POST /api/products
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

name: "Product Name"
price: 100
category: "Category"
description: "Description" (optional)
stock: 10 (optional)
image: <file> (optional)
```

**Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

### Update Product (Admin Only)
```http
PUT /api/products/:id
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

name: "Updated Name" (optional)
price: 150 (optional)
category: "New Category" (optional)
image: <file> (optional)
```

### Delete Product (Admin Only)
```http
DELETE /api/products/:id
Authorization: Bearer <admin_token>
```

---

## Order Endpoints

### Create Order
```http
POST /api/orders
Content-Type: application/json

{
  "customerName": "John Doe",
  "email": "john@example.com",
  "address": "123 Main St",
  "products": [
    {
      "name": "Product Name",
      "quantity": 2,
      "price": 100,
      "image": "/uploads/image.jpg"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "customerName": "John Doe",
    "email": "john@example.com",
    "address": "123 Main St",
    "products": [...],
    "totalAmount": 200,
    "status": "Pending",
    "date": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### Get All Orders (Admin Only)
```http
GET /api/orders?page=1&limit=10&status=Pending
Authorization: Bearer <admin_token>
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `status` (optional): Filter by status (Pending, Shipped, Completed, Cancelled)

### Get Single Order (Admin Only)
```http
GET /api/orders/:id
Authorization: Bearer <admin_token>
```

### Update Order Status (Admin Only)
```http
PUT /api/orders/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "status": "Shipped" // Pending, Shipped, Completed, Cancelled
}
```

### Delete Order (Admin Only)
```http
DELETE /api/orders/:id
Authorization: Bearer <admin_token>
```

---

## Health Check

### Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

**Status Codes:**
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

**Validation Errors:**
```json
{
  "success": false,
  "error": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

---

## Rate Limiting

- General API: 100 requests per 15 minutes per IP
- Auth endpoints: 5 requests per 15 minutes per IP

---

## Notes

1. All timestamps are in ISO 8601 format
2. All prices are in the base currency (ETB)
3. Image URLs are relative paths from the server root
4. Admin routes require a user with `role: "admin"`
5. Pagination is 1-indexed (page 1 is the first page)


