# WeGfit3D E-Commerce Setup Guide

## 🎯 Overview

This is a complete e-commerce solution with:
- **Supabase** backend for products and orders
- **Seller Dashboard** for managing products and viewing orders
- **Public Shop** for customers to browse and purchase
- **REST API** for connecting online store with local seller interface

---

## 📋 Setup Instructions

### Step 1: Set Up Supabase Database

1. Open your Supabase dashboard: https://xvnkxtfmonnubuogprhj.supabase.co

2. Navigate to **SQL Editor** (in the left sidebar)

3. Open the `supabase-schema.sql` file in this project

4. Copy the entire SQL script and paste it into the Supabase SQL Editor

5. Click **Run** to execute the script

6. Verify tables were created:
   - Go to **Table Editor** in Supabase
   - You should see: `products`, `orders`, `order_items`, `customers`, `categories`

### Step 2: Environment Variables

The `.env.local` file has already been created with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xvnkxtfmonnubuogprhj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SELLER_ADMIN_PASSWORD=admin123
```

⚠️ **IMPORTANT**: Change the `SELLER_ADMIN_PASSWORD` to something secure!

### Step 3: Install Dependencies & Run

```bash
npm install
npm run dev
```

The app will be running at: http://localhost:3000

---

## 🔑 Access Points

### Public Store
- **URL**: http://localhost:3000
- **Shop Page**: http://localhost:3000/shop
- **Cart**: http://localhost:3000/cart

### Seller Dashboard
- **URL**: http://localhost:3000/seller
- **Password**: `admin123` (change this in `.env.local`)

---

## 📊 Database Schema

### Products Table
```
- id (UUID)
- name (VARCHAR)
- description (TEXT)
- price (DECIMAL)
- image_url (TEXT)
- image_emoji (TEXT)
- category (VARCHAR)
- rating (DECIMAL)
- stock_quantity (INTEGER)
- is_active (BOOLEAN)
- is_customizable (BOOLEAN)
- customization_options (JSONB)
- tags (TEXT[])
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Orders Table
```
- id (UUID)
- customer_id (UUID, FK to customers)
- customer_email (VARCHAR)
- customer_name (VARCHAR)
- customer_phone (VARCHAR)
- shipping_address (JSONB)
- billing_address (JSONB)
- subtotal (DECIMAL)
- shipping_cost (DECIMAL)
- tax (DECIMAL)
- total (DECIMAL)
- status (VARCHAR: pending, processing, shipped, delivered, cancelled, refunded)
- payment_status (VARCHAR: pending, paid, failed, refunded)
- payment_method (VARCHAR)
- notes (TEXT)
- tracking_number (VARCHAR)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Order Items Table
```
- id (UUID)
- order_id (UUID, FK to orders)
- product_id (UUID, FK to products)
- product_name (VARCHAR)
- product_image (TEXT)
- quantity (INTEGER)
- unit_price (DECIMAL)
- total_price (DECIMAL)
- customization_data (JSONB)
- created_at (TIMESTAMP)
```

---

## 🔌 API Endpoints

### Products

**GET** `/api/products`
- Get all active products
- Query params: `category`, `includeInactive`

**GET** `/api/products/[id]`
- Get a single product

**POST** `/api/products`
- Create a new product
- Body: `{ name, description, price, image_emoji, category, stock_quantity, is_active }`

**PATCH** `/api/products/[id]`
- Update a product

**DELETE** `/api/products/[id]`
- Soft delete a product (sets `is_active` to false)

### Orders

**GET** `/api/orders`
- Get all orders
- Query params: `status`, `email`, `limit`

**GET** `/api/orders/[id]`
- Get a single order with items

**POST** `/api/orders`
- Create a new order
- Body:
```json
{
  "customer": {
    "email": "customer@example.com",
    "name": "John Doe",
    "phone": "1234567890"
  },
  "shipping_address": {
    "line1": "123 Main St",
    "city": "City",
    "state": "State",
    "zip": "12345",
    "country": "USA"
  },
  "items": [
    {
      "product_id": "uuid",
      "quantity": 2,
      "customization": {}
    }
  ],
  "payment_method": "Credit Card"
}
```

**PATCH** `/api/orders/[id]`
- Update order status, tracking number, etc.

**DELETE** `/api/orders/[id]`
- Cancel an order (sets status to 'cancelled')

---

## 🖥️ Seller Dashboard Features

### Overview Tab
- Quick stats (total products, orders, revenue)
- Recent orders list
- Low stock alerts

### Products Tab
- View all products (active and inactive)
- Create new products
- Edit existing products
- Delete products (soft delete)
- Stock management

### Orders Tab
- View all orders with details
- Update order status (pending → processing → shipped → delivered)
- View customer information
- View shipping address
- See order items and totals

---

## 🛠️ Local Development Workflow

### For Sellers (Local Interface)

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open seller dashboard: http://localhost:3000/seller

3. Login with password (default: `admin123`)

4. Manage products and orders through the dashboard

### For Customers (Online Store)

1. The same app serves the public store at http://localhost:3000

2. Customers can:
   - Browse products
   - Add to cart
   - Place orders
   - Orders automatically appear in seller dashboard

---

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Connect to Vercel: https://vercel.com

3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SELLER_ADMIN_PASSWORD`

4. Deploy!

Your online store will be live, and you can still access the seller dashboard at:
`https://your-domain.vercel.app/seller`

---

## 🔒 Security Notes

1. **Change the seller password** in `.env.local`

2. The current setup uses Supabase RLS (Row Level Security):
   - Products: Public can view active products
   - Orders: Users can only see their own orders
   - Seller dashboard uses client-side auth (basic password)

3. For production, consider:
   - Implementing proper authentication (NextAuth.js, Supabase Auth)
   - Adding admin roles in Supabase
   - Protecting API routes with middleware
   - Using environment-specific keys

---

## 📝 Sample Data

The SQL script includes 6 sample products:
1. Custom Photo Lamp ($89)
2. Personalized Keychain ($29)
3. Smart NFC Gift Tag ($49)
4. 3D Printed Photo Frame ($59)
5. Custom Badge Set ($39)
6. Premium Gift Box ($99)

All products include customization options stored as JSON.

---

## 🆘 Troubleshooting

### Issue: Can't connect to Supabase
- Verify your Supabase URL and API key in `.env.local`
- Check if the SQL script ran successfully
- Verify RLS policies are enabled

### Issue: Products not showing
- Make sure SQL script created sample products
- Check if products are marked as `is_active = true`
- Check browser console for errors

### Issue: Orders not creating
- Verify all required fields are provided
- Check product stock quantities
- Review API logs in terminal

---

## 📞 Support

For issues or questions:
1. Check Supabase logs: https://xvnkxtfmonnubuogprhj.supabase.co/project/_/logs
2. Check browser console for errors
3. Check terminal logs for API errors

---

## 🎉 Next Steps

1. Customize the product categories
2. Add image upload functionality
3. Integrate payment gateway (Stripe, PayPal)
4. Add email notifications for orders
5. Implement proper authentication
6. Add product reviews and ratings
7. Create customer accounts

---

Happy Selling! 🚀
