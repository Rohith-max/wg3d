# WeGfit3D E-Commerce System Architecture

## 🏗️ System Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                        YOUR NEXT.JS APPLICATION                   │
│                        (localhost:3000)                           │
│                                                                   │
│  ┌────────────────────────┐    ┌──────────────────────────┐    │
│  │   CUSTOMER INTERFACE   │    │   SELLER INTERFACE       │    │
│  │   (Public Pages)       │    │   (Admin Dashboard)      │    │
│  │                        │    │                          │    │
│  │  • Home Page           │    │  • /seller (Protected)   │    │
│  │  • /shop               │    │  • Product Management    │    │
│  │  • /cart               │    │  • Order Management      │    │
│  │  • /wishlist           │    │  • Analytics Dashboard   │    │
│  │  • Product Browsing    │    │  • Stock Alerts          │    │
│  └────────┬───────────────┘    └──────────┬───────────────┘    │
│           │                               │                     │
│           └───────────────┬───────────────┘                     │
│                           │                                     │
│                           ▼                                     │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              API ROUTES (REST API)                     │    │
│  │                                                         │    │
│  │  Products:                  Orders:                    │    │
│  │  • GET    /api/products    • GET    /api/orders       │    │
│  │  • GET    /api/products/:id• GET    /api/orders/:id   │    │
│  │  • POST   /api/products    • POST   /api/orders       │    │
│  │  • PATCH  /api/products/:id• PATCH  /api/orders/:id   │    │
│  │  • DELETE /api/products/:id• DELETE /api/orders/:id   │    │
│  └────────────────────────┬───────────────────────────────┘    │
│                           │                                     │
└───────────────────────────┼─────────────────────────────────────┘
                            │
                            │ Supabase Client
                            │ (Real-time sync)
                            │
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│                      SUPABASE (Cloud Database)                    │
│                https://xvnkxtfmonnubuogprhj.supabase.co          │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   products   │  │    orders    │  │ order_items  │          │
│  │              │  │              │  │              │          │
│  │ • id         │  │ • id         │  │ • id         │          │
│  │ • name       │  │ • customer   │  │ • order_id   │          │
│  │ • price      │  │ • total      │  │ • product_id │          │
│  │ • stock      │  │ • status     │  │ • quantity   │          │
│  │ • category   │  │ • address    │  │ • price      │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                   │
│  ┌──────────────┐  ┌──────────────────────────────────────┐    │
│  │  customers   │  │    Row Level Security (RLS)          │    │
│  │              │  │  • Public: Read active products      │    │
│  │ • id         │  │  • Users: Own orders only            │    │
│  │ • email      │  │  • Auth: Full product management     │    │
│  │ • name       │  │                                       │    │
│  └──────────────┘  └──────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Examples

### 1. Customer Views Products

```
Customer Browser
      │
      │ GET /shop
      ▼
Next.js Page
      │
      │ fetch('/api/products')
      ▼
API Route
      │
      │ supabase.from('products').select()
      ▼
Supabase DB
      │
      │ Returns products data
      ▼
Customer sees products
```

### 2. Seller Adds New Product

```
Seller Dashboard (/seller)
      │
      │ Clicks "Add Product"
      │ Fills form
      ▼
POST /api/products
      │
      │ Validates data
      │ supabase.from('products').insert()
      ▼
Supabase DB
      │
      │ Product saved
      ▼
Customer Shop Page
(Auto-updates on next visit)
```

### 3. Customer Places Order

```
Customer Cart
      │
      │ Clicks "Checkout"
      ▼
POST /api/orders
      │
      │ 1. Validates products
      │ 2. Checks stock
      │ 3. Calculates totals
      ▼
Supabase DB
      │
      │ 1. Creates order
      │ 2. Creates order_items
      │ 3. Updates stock
      ▼
Seller Dashboard
(Order appears immediately)
```

## 📊 Database Relationships

```
┌─────────────┐
│  products   │
│             │
│  id (PK)    │◄─────────┐
│  name       │          │
│  price      │          │
│  stock      │          │
└─────────────┘          │
                         │ product_id (FK)
┌─────────────┐          │
│   orders    │          │
│             │          │
│  id (PK)    │◄─────┐   │
│  customer   │      │   │
│  total      │      │   │
│  status     │      │   │
└─────────────┘      │   │
                     │   │
                     │   │
              ┌──────┴───┴────┐
              │  order_items  │
              │               │
              │  id (PK)      │
              │  order_id (FK)│
              │  product_id(FK)│
              │  quantity     │
              │  price        │
              └───────────────┘
```

## 🛠️ Technology Stack

```
┌─────────────────────────────────────┐
│         Frontend Layer              │
│  • Next.js 16 (React 19)           │
│  • TypeScript                       │
│  • Tailwind CSS                     │
│  • shadcn/ui components             │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│         API Layer                   │
│  • Next.js API Routes               │
│  • RESTful endpoints                │
│  • Server-side validation           │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│         Data Layer                  │
│  • Supabase (PostgreSQL)            │
│  • @supabase/supabase-js            │
│  • Row Level Security               │
└─────────────────────────────────────┘
```

## 🔐 Authentication & Authorization

```
PUBLIC ACCESS (Anyone)
├─ View active products
├─ Browse categories
├─ Add to cart (localStorage)
└─ View product details

AUTHENTICATED CUSTOMERS (Future)
├─ Place orders
├─ View order history
├─ Save addresses
└─ Manage wishlist (persistent)

SELLER ADMIN (Password: admin123)
├─ Manage products (CRUD)
├─ View all orders
├─ Update order status
├─ Track inventory
└─ View analytics
```

## 📱 User Journeys

### Customer Journey
```
1. Visit site → Browse products → Add to cart
                      ↓
2. View cart → Adjust quantities → Proceed to checkout
                      ↓
3. Enter details → Place order → Receive confirmation
                      ↓
4. Track order status → Receive product
```

### Seller Journey
```
1. Login to /seller → View dashboard
                      ↓
2. Add/Edit products → Update stock → Set prices
                      ↓
3. Receive orders → Update status → Add tracking
                      ↓
4. Monitor analytics → Manage inventory → Process orders
```

## 🔄 Real-Time Sync

```
┌──────────────────────┐
│  Seller adds product │
│  in dashboard        │
└──────────┬───────────┘
           │
           ▼
    ┌─────────────┐
    │  Supabase   │
    │  Database   │
    └──────┬──────┘
           │
           ├────────────────────────┐
           │                        │
           ▼                        ▼
┌──────────────────┐    ┌──────────────────┐
│ Customer Shop    │    │ Seller Dashboard │
│ (On next load)   │    │ (Immediate)      │
└──────────────────┘    └──────────────────┘
```

## 📦 Project Structure

```
d:\WeGfit3D_carting-main
├── app/
│   ├── api/
│   │   ├── products/
│   │   │   ├── route.ts          # GET, POST products
│   │   │   └── [id]/route.ts     # GET, PATCH, DELETE product
│   │   └── orders/
│   │       ├── route.ts          # GET, POST orders
│   │       └── [id]/route.ts     # GET, PATCH, DELETE order
│   ├── seller/
│   │   └── page.tsx              # Seller dashboard
│   ├── shop/
│   │   └── page.tsx              # Product listing
│   ├── cart/
│   │   └── page.tsx              # Shopping cart
│   └── wishlist/
│       └── page.tsx              # Wishlist
├── lib/
│   ├── supabase.ts               # Supabase client
│   ├── api.ts                    # API helpers
│   ├── types.ts                  # TypeScript types
│   └── cart-context.tsx          # Cart state management
├── supabase-schema.sql           # Database schema
├── .env.local                    # Environment variables
├── SETUP_GUIDE.md               # Setup instructions
└── IMPLEMENTATION_COMPLETE.md   # This file
```

## 🎯 Quick Reference

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=https://xvnkxtfmonnubuogprhj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SELLER_ADMIN_PASSWORD=admin123
```

### Important URLs
- **Dev Server**: http://localhost:3000
- **Shop**: http://localhost:3000/shop
- **Seller Dashboard**: http://localhost:3000/seller
- **Supabase Dashboard**: https://xvnkxtfmonnubuogprhj.supabase.co

### Database Tables
- `products` - Product catalog
- `orders` - Customer orders
- `order_items` - Line items in orders
- `customers` - Customer information
- `categories` - Product categories

### API Endpoints
- `/api/products` - Product management
- `/api/orders` - Order management

---

**Ready to start? Follow SETUP_GUIDE.md!** 🚀
