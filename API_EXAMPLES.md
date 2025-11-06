# API Usage Examples

This document shows how to use the API endpoints for integrating external applications or building additional features.

## Base URL
```
http://localhost:3000/api  (Development)
https://your-domain.vercel.app/api  (Production)
```

---

## 📦 Products API

### 1. Get All Products

**GET** `/api/products`

**Query Parameters:**
- `category` (optional) - Filter by category
- `includeInactive` (optional) - Include inactive products (true/false)

**Example Request:**
```bash
# Get all active products
curl http://localhost:3000/api/products

# Get products by category
curl http://localhost:3000/api/products?category=Lamps%20%26%20Lights

# Get all products including inactive
curl http://localhost:3000/api/products?includeInactive=true
```

**Example Response:**
```json
{
  "products": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "name": "Custom Photo Lamp",
      "description": "Personalized 3D-printed lamp with your favorite photo",
      "price": 89.00,
      "image_emoji": "💡",
      "category": "Lamps & Lights",
      "rating": 4.9,
      "stock_quantity": 50,
      "is_active": true,
      "is_customizable": true,
      "customization_options": {
        "fields": [
          {
            "name": "photo",
            "type": "image",
            "label": "Upload Photo",
            "required": true
          }
        ]
      },
      "created_at": "2025-11-04T10:00:00Z",
      "updated_at": "2025-11-04T10:00:00Z"
    }
  ]
}
```

### 2. Get Single Product

**GET** `/api/products/[id]`

**Example Request:**
```bash
curl http://localhost:3000/api/products/123e4567-e89b-12d3-a456-426614174000
```

**Example Response:**
```json
{
  "product": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "name": "Custom Photo Lamp",
    "description": "Personalized 3D-printed lamp with your favorite photo",
    "price": 89.00,
    "image_emoji": "💡",
    "category": "Lamps & Lights",
    "rating": 4.9,
    "stock_quantity": 50,
    "is_active": true,
    "is_customizable": true
  }
}
```

### 3. Create Product

**POST** `/api/products`

**Request Body:**
```json
{
  "name": "New Custom Item",
  "description": "A brand new customizable product",
  "price": 45.99,
  "image_emoji": "🎨",
  "category": "Custom Gifts",
  "stock_quantity": 100,
  "is_active": true,
  "is_customizable": true,
  "customization_options": {
    "fields": [
      {
        "name": "color",
        "type": "select",
        "label": "Choose Color",
        "options": ["Red", "Blue", "Green"],
        "required": true
      }
    ]
  }
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Custom Item",
    "description": "A brand new customizable product",
    "price": 45.99,
    "image_emoji": "🎨",
    "category": "Custom Gifts",
    "stock_quantity": 100,
    "is_active": true
  }'
```

**Example Response:**
```json
{
  "product": {
    "id": "234e5678-e89b-12d3-a456-426614174001",
    "name": "New Custom Item",
    "description": "A brand new customizable product",
    "price": 45.99,
    "image_emoji": "🎨",
    "category": "Custom Gifts",
    "stock_quantity": 100,
    "is_active": true,
    "created_at": "2025-11-04T15:30:00Z"
  }
}
```

### 4. Update Product

**PATCH** `/api/products/[id]`

**Request Body:** (Only include fields to update)
```json
{
  "price": 39.99,
  "stock_quantity": 75,
  "is_active": true
}
```

**Example Request:**
```bash
curl -X PATCH http://localhost:3000/api/products/123e4567-e89b-12d3-a456-426614174000 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 39.99,
    "stock_quantity": 75
  }'
```

### 5. Delete Product (Soft Delete)

**DELETE** `/api/products/[id]`

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/products/123e4567-e89b-12d3-a456-426614174000
```

**Example Response:**
```json
{
  "message": "Product deleted successfully",
  "product": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "is_active": false
  }
}
```

---

## 🛒 Orders API

### 1. Get All Orders

**GET** `/api/orders`

**Query Parameters:**
- `status` (optional) - Filter by status (pending, processing, shipped, delivered, cancelled)
- `email` (optional) - Filter by customer email
- `limit` (optional) - Limit number of results

**Example Request:**
```bash
# Get all orders
curl http://localhost:3000/api/orders

# Get pending orders
curl http://localhost:3000/api/orders?status=pending

# Get orders by email
curl http://localhost:3000/api/orders?email=customer@example.com

# Get latest 10 orders
curl http://localhost:3000/api/orders?limit=10
```

**Example Response:**
```json
{
  "orders": [
    {
      "id": "345e6789-e89b-12d3-a456-426614174002",
      "customer_id": null,
      "customer_email": "john@example.com",
      "customer_name": "John Doe",
      "customer_phone": "1234567890",
      "shipping_address": {
        "line1": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zip": "10001",
        "country": "USA"
      },
      "subtotal": 89.00,
      "shipping_cost": 10.00,
      "tax": 8.90,
      "total": 107.90,
      "status": "pending",
      "payment_status": "pending",
      "payment_method": "Credit Card",
      "created_at": "2025-11-04T14:00:00Z",
      "order_items": [
        {
          "id": "456e7890-e89b-12d3-a456-426614174003",
          "order_id": "345e6789-e89b-12d3-a456-426614174002",
          "product_id": "123e4567-e89b-12d3-a456-426614174000",
          "product_name": "Custom Photo Lamp",
          "product_image": "💡",
          "quantity": 1,
          "unit_price": 89.00,
          "total_price": 89.00,
          "customization_data": {
            "photo": "uploaded_image.jpg",
            "size": "Medium"
          }
        }
      ]
    }
  ]
}
```

### 2. Get Single Order

**GET** `/api/orders/[id]`

**Example Request:**
```bash
curl http://localhost:3000/api/orders/345e6789-e89b-12d3-a456-426614174002
```

### 3. Create Order

**POST** `/api/orders`

**Request Body:**
```json
{
  "customer": {
    "email": "customer@example.com",
    "name": "Jane Smith",
    "phone": "9876543210"
  },
  "shipping_address": {
    "line1": "456 Oak Avenue",
    "line2": "Apt 5B",
    "city": "Los Angeles",
    "state": "CA",
    "zip": "90001",
    "country": "USA"
  },
  "billing_address": {
    "line1": "456 Oak Avenue",
    "city": "Los Angeles",
    "state": "CA",
    "zip": "90001",
    "country": "USA"
  },
  "items": [
    {
      "product_id": "123e4567-e89b-12d3-a456-426614174000",
      "quantity": 2,
      "customization": {
        "photo": "my_photo.jpg",
        "size": "Large"
      }
    },
    {
      "product_id": "234e5678-e89b-12d3-a456-426614174001",
      "quantity": 1
    }
  ],
  "payment_method": "Credit Card",
  "notes": "Please handle with care"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer": {
      "email": "customer@example.com",
      "name": "Jane Smith"
    },
    "shipping_address": {
      "line1": "456 Oak Avenue",
      "city": "Los Angeles",
      "state": "CA",
      "zip": "90001",
      "country": "USA"
    },
    "items": [
      {
        "product_id": "123e4567-e89b-12d3-a456-426614174000",
        "quantity": 2
      }
    ]
  }'
```

**Example Response:**
```json
{
  "order": {
    "id": "567e8901-e89b-12d3-a456-426614174004",
    "customer_email": "customer@example.com",
    "customer_name": "Jane Smith",
    "subtotal": 178.00,
    "shipping_cost": 10.00,
    "tax": 17.80,
    "total": 205.80,
    "status": "pending",
    "payment_status": "pending",
    "created_at": "2025-11-04T15:45:00Z",
    "order_items": [...]
  }
}
```

**Automatic Actions:**
- ✅ Validates all products exist
- ✅ Checks stock availability
- ✅ Calculates totals (subtotal, tax, shipping)
- ✅ Creates order and order items
- ✅ Updates product stock quantities

### 4. Update Order Status

**PATCH** `/api/orders/[id]`

**Request Body:**
```json
{
  "status": "shipped",
  "tracking_number": "TRACK123456789"
}
```

**Example Request:**
```bash
curl -X PATCH http://localhost:3000/api/orders/345e6789-e89b-12d3-a456-426614174002 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "shipped",
    "tracking_number": "TRACK123456789"
  }'
```

**Valid Status Values:**
- `pending` - Order placed, awaiting processing
- `processing` - Order being prepared
- `shipped` - Order shipped to customer
- `delivered` - Order delivered successfully
- `cancelled` - Order cancelled
- `refunded` - Order refunded

### 5. Cancel Order

**DELETE** `/api/orders/[id]`

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/orders/345e6789-e89b-12d3-a456-426614174002
```

**Example Response:**
```json
{
  "message": "Order cancelled successfully",
  "order": {
    "id": "345e6789-e89b-12d3-a456-426614174002",
    "status": "cancelled"
  }
}
```

---

## 🔌 Integration Examples

### JavaScript/TypeScript (Fetch API)

```typescript
// Get products
async function getProducts(category?: string) {
  const url = category 
    ? `/api/products?category=${encodeURIComponent(category)}`
    : '/api/products'
  
  const response = await fetch(url)
  const data = await response.json()
  return data.products
}

// Create order
async function createOrder(orderData) {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(orderData)
  })
  
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error)
  }
  
  const data = await response.json()
  return data.order
}

// Update product
async function updateProduct(productId: string, updates: any) {
  const response = await fetch(`/api/products/${productId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates)
  })
  
  const data = await response.json()
  return data.product
}
```

### Python (Requests Library)

```python
import requests

BASE_URL = "http://localhost:3000/api"

# Get products
def get_products(category=None):
    params = {'category': category} if category else {}
    response = requests.get(f"{BASE_URL}/products", params=params)
    return response.json()['products']

# Create product
def create_product(product_data):
    response = requests.post(
        f"{BASE_URL}/products",
        json=product_data
    )
    return response.json()['product']

# Create order
def create_order(order_data):
    response = requests.post(
        f"{BASE_URL}/orders",
        json=order_data
    )
    return response.json()['order']

# Update order status
def update_order_status(order_id, status, tracking_number=None):
    data = {'status': status}
    if tracking_number:
        data['tracking_number'] = tracking_number
    
    response = requests.patch(
        f"{BASE_URL}/orders/{order_id}",
        json=data
    )
    return response.json()['order']
```

### cURL Examples

```bash
# Get all products
curl http://localhost:3000/api/products

# Create a product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":29.99,"category":"Test"}'

# Update a product
curl -X PATCH http://localhost:3000/api/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{"price":24.99}'

# Get orders by status
curl "http://localhost:3000/api/orders?status=pending"

# Create an order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d @order.json

# Update order status
curl -X PATCH http://localhost:3000/api/orders/ORDER_ID \
  -H "Content-Type: application/json" \
  -d '{"status":"shipped","tracking_number":"TRACK123"}'
```

---

## 🚨 Error Handling

### Common HTTP Status Codes

- `200` - Success
- `201` - Created (for POST requests)
- `400` - Bad Request (missing required fields, validation errors)
- `404` - Not Found (product or order doesn't exist)
- `500` - Internal Server Error

### Error Response Format

```json
{
  "error": "Error message describing what went wrong"
}
```

### Example Error Responses

**Product Not Found:**
```json
{
  "error": "Product not found"
}
```

**Insufficient Stock:**
```json
{
  "error": "Insufficient stock for Custom Photo Lamp"
}
```

**Missing Required Fields:**
```json
{
  "error": "Missing required fields"
}
```

---

## 💡 Best Practices

1. **Always validate data** before sending to API
2. **Handle errors gracefully** in your application
3. **Use HTTPS in production** to secure data transmission
4. **Implement retry logic** for failed requests
5. **Cache product data** to reduce API calls
6. **Use query parameters** to filter and limit results
7. **Monitor API usage** to optimize performance

---

## 🔐 Security Notes

- All API routes are currently open (no authentication required)
- For production, implement authentication middleware
- Use rate limiting to prevent abuse
- Validate all input data server-side
- Use HTTPS for all API calls in production
- Store sensitive credentials in environment variables

---

## 📊 Rate Limiting (Recommended for Production)

Consider implementing rate limiting:
- Products API: 100 requests/minute
- Orders API: 50 requests/minute
- Create Order: 10 requests/minute per IP

---

**Ready to integrate? Start with the examples above!** 🚀
