"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import ImageUpload from "@/components/image-upload"
import { 
  Package, 
  ShoppingBag, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  RefreshCw,
  CheckCircle,
  XCircle,
  Truck,
  Clock
} from "lucide-react"
import type { Product, OrderWithItems, OrderStatus } from "@/lib/types"

export default function SellerDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<OrderWithItems[]>([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Product form state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [showProductForm, setShowProductForm] = useState(false)
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: 0,
    image_emoji: "",
    images: [] as string[],
    category: "",
    stock_quantity: 0,
    is_active: true
  })

  const handleLogin = () => {
    if (password === "admin123") { // You should change this!
      setIsAuthenticated(true)
      fetchProducts()
      fetchOrders()
    } else {
      alert("Invalid password!")
    }
  }

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/products?includeInactive=true")
      const data = await res.json()
      setProducts(data.products || [])
    } catch (error) {
      console.error("Error fetching products:", error)
    }
    setLoading(false)
  }

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/orders")
      const data = await res.json()
      setOrders(data.orders || [])
    } catch (error) {
      console.error("Error fetching orders:", error)
    }
    setLoading(false)
  }

  const handleCreateProduct = async () => {
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productForm)
      })
      
      if (res.ok) {
        alert("Product created successfully!")
        setShowProductForm(false)
        resetProductForm()
        fetchProducts()
      }
    } catch (error) {
      console.error("Error creating product:", error)
      alert("Failed to create product")
    }
  }

  const handleUpdateProduct = async () => {
    if (!editingProduct) return
    
    try {
      const res = await fetch(`/api/products/${editingProduct.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productForm)
      })
      
      if (res.ok) {
        alert("Product updated successfully!")
        setShowProductForm(false)
        setEditingProduct(null)
        resetProductForm()
        fetchProducts()
      }
    } catch (error) {
      console.error("Error updating product:", error)
      alert("Failed to update product")
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return
    
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" })
      if (res.ok) {
        alert("Product deleted successfully!")
        fetchProducts()
      }
    } catch (error) {
      console.error("Error deleting product:", error)
      alert("Failed to delete product")
    }
  }

  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      })
      
      if (res.ok) {
        alert("Order status updated!")
        fetchOrders()
      }
    } catch (error) {
      console.error("Error updating order:", error)
      alert("Failed to update order")
    }
  }

  const resetProductForm = () => {
    setProductForm({
      name: "",
      description: "",
      price: 0,
      image_emoji: "",
      images: [],
      category: "",
      stock_quantity: 0,
      is_active: true
    })
  }

  const startEditProduct = (product: Product) => {
    setEditingProduct(product)
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image_emoji: product.image_emoji || "",
      images: product.images || [],
      category: product.category,
      stock_quantity: product.stock_quantity,
      is_active: product.is_active
    })
    setShowProductForm(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-500"
      case "processing": return "bg-blue-500"
      case "shipped": return "bg-purple-500"
      case "delivered": return "bg-green-500"
      case "cancelled": return "bg-red-500"
      default: return "bg-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock size={16} />
      case "processing": return <RefreshCw size={16} />
      case "shipped": return <Truck size={16} />
      case "delivered": return <CheckCircle size={16} />
      case "cancelled": return <XCircle size={16} />
      default: return null
    }
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="w-full max-w-md p-8">
          <h1 className="text-3xl font-bold mb-6 text-center">Seller Dashboard</h1>
          <p className="text-muted-foreground mb-6 text-center">
            Enter admin password to access the dashboard
          </p>
          <Input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="mb-4"
          />
          <Button onClick={handleLogin} className="w-full">
            Login
          </Button>
        </Card>
      </main>
    )
  }

  const stats = {
    totalProducts: products.length,
    activeProducts: products.filter(p => p.is_active).length,
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === "pending").length,
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0)
  }

  return (
    <main className="min-h-screen bg-background pt-24 px-4 pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Seller Dashboard</h1>
          <Button variant="outline" onClick={() => { setIsAuthenticated(false); setPassword("") }}>
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Products</span>
              <Package className="text-primary" size={20} />
            </div>
            <p className="text-3xl font-bold">{stats.totalProducts}</p>
            <p className="text-sm text-muted-foreground">{stats.activeProducts} active</p>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Orders</span>
              <ShoppingBag className="text-primary" size={20} />
            </div>
            <p className="text-3xl font-bold">{stats.totalOrders}</p>
            <p className="text-sm text-muted-foreground">{stats.pendingOrders} pending</p>
          </Card>
          
          <Card className="p-6 lg:col-span-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Total Revenue</span>
            </div>
            <p className="text-3xl font-bold">${stats.totalRevenue.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground">All time</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
                <div className="space-y-3">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-semibold">{order.customer_name}</p>
                        <p className="text-sm text-muted-foreground">${order.total.toFixed(2)}</p>
                      </div>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Low Stock Products</h2>
                <div className="space-y-3">
                  {products
                    .filter(p => p.stock_quantity < 10)
                    .slice(0, 5)
                    .map((product) => (
                      <div key={product.id} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-semibold">{product.name}</p>
                          <p className="text-sm text-muted-foreground">{product.category}</p>
                        </div>
                        <Badge variant={product.stock_quantity === 0 ? "destructive" : "secondary"}>
                          {product.stock_quantity} left
                        </Badge>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Manage Products</h2>
              <div className="flex gap-2">
                <Button onClick={fetchProducts} variant="outline">
                  <RefreshCw size={16} className="mr-2" />
                  Refresh
                </Button>
                <Button onClick={() => { resetProductForm(); setEditingProduct(null); setShowProductForm(true) }}>
                  <Plus size={16} className="mr-2" />
                  Add Product
                </Button>
              </div>
            </div>

            {showProductForm && (
              <Card className="p-6 mb-6">
                <h3 className="text-xl font-bold mb-4">
                  {editingProduct ? "Edit Product" : "Create New Product"}
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Product Name"
                      value={productForm.name}
                      onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                    />
                    <Input
                      placeholder="Emoji (e.g., 💡) - Optional if using images"
                      value={productForm.image_emoji}
                      onChange={(e) => setProductForm({...productForm, image_emoji: e.target.value})}
                    />
                    <Input
                      placeholder="Category"
                      value={productForm.category}
                      onChange={(e) => setProductForm({...productForm, category: e.target.value})}
                    />
                    <Input
                      type="number"
                      placeholder="Price"
                      value={productForm.price || ''}
                      onChange={(e) => setProductForm({...productForm, price: parseFloat(e.target.value) || 0})}
                    />
                    <Input
                      type="number"
                      placeholder="Stock Quantity"
                      value={productForm.stock_quantity || ''}
                      onChange={(e) => setProductForm({...productForm, stock_quantity: parseInt(e.target.value) || 0})}
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="is_active"
                        checked={productForm.is_active}
                        onChange={(e) => setProductForm({...productForm, is_active: e.target.checked})}
                      />
                      <label htmlFor="is_active">Active</label>
                    </div>
                  </div>
                  
                  <Textarea
                    placeholder="Description"
                    value={productForm.description}
                    onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                    rows={4}
                  />

                  <div className="border-t pt-4">
                    <label className="block text-sm font-semibold mb-2">Product Images</label>
                    <ImageUpload
                      images={productForm.images}
                      onChange={(images) => setProductForm({...productForm, images})}
                      maxImages={5}
                    />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button onClick={editingProduct ? handleUpdateProduct : handleCreateProduct}>
                    {editingProduct ? "Update" : "Create"} Product
                  </Button>
                  <Button variant="outline" onClick={() => { setShowProductForm(false); setEditingProduct(null); resetProductForm() }}>
                    Cancel
                  </Button>
                </div>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product) => {
                const displayImage = product.images && product.images.length > 0 
                  ? product.images[0] 
                  : product.image_url || product.image_emoji
                
                // Check if it's a URL (http/https) or base64 data
                const isImageUrl = displayImage && (
                  displayImage.startsWith('http://') || 
                  displayImage.startsWith('https://') || 
                  displayImage.startsWith('data:image/')
                )
                
                return (
                  <Card key={product.id} className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      {isImageUrl ? (
                        <div className="w-20 h-20 rounded overflow-hidden flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                          <img 
                            src={displayImage} 
                            alt={product.name} 
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                      ) : (
                        <span className="text-4xl">{displayImage || '🎁'}</span>
                      )}
                      <Badge variant={product.is_active ? "default" : "secondary"}>
                        {product.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xl font-bold text-primary">₹{product.price}</span>
                      <span className="text-sm">Stock: {product.stock_quantity}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => startEditProduct(product)}>
                        <Edit size={14} />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDeleteProduct(product.id)}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Manage Orders</h2>
              <Button onClick={fetchOrders} variant="outline">
                <RefreshCw size={16} className="mr-2" />
                Refresh
              </Button>
            </div>

            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{order.customer_name}</h3>
                      <p className="text-sm text-muted-foreground">{order.customer_email}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(order.created_at!).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">${order.total.toFixed(2)}</p>
                      <Badge className={`${getStatusColor(order.status)} mt-2`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{order.status}</span>
                      </Badge>
                    </div>
                  </div>

                  <div className="border-t pt-4 mb-4">
                    <h4 className="font-semibold mb-2">Order Items:</h4>
                    <div className="space-y-2">
                      {order.order_items?.map((item: any) => (
                        <div key={item.id} className="flex justify-between items-center bg-muted/30 p-2 rounded">
                          <span>{item.product_name} x {item.quantity}</span>
                          <span className="font-semibold">${item.total_price.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-semibold mb-2">Update Status:</h4>
                    <div className="flex flex-wrap gap-2">
                      {(['pending', 'processing', 'shipped', 'delivered'] as OrderStatus[]).map((status) => (
                        <Button
                          key={status}
                          size="sm"
                          variant={order.status === status ? "default" : "outline"}
                          onClick={() => handleUpdateOrderStatus(order.id, status)}
                        >
                          {status}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {order.shipping_address && (
                    <div className="border-t pt-4 mt-4">
                      <h4 className="font-semibold mb-2">Shipping Address:</h4>
                      <p className="text-sm text-muted-foreground">
                        {order.shipping_address.line1}, {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip}
                      </p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="payments">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Payment Verifications</h2>
              <p className="text-muted-foreground">Verify UPI payments from customers</p>
            </div>
            <iframe 
              src="/seller/payments" 
              className="w-full h-[800px] border-0 rounded-lg bg-background"
              title="Payment Verifications"
            />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
