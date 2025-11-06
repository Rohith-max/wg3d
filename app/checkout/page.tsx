"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Copy, QrCode, ArrowLeft, Loader2 } from "lucide-react"
import Image from "next/image"
import Navbar from "@/components/navbar"

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, cartTotal } = useCart()
  const [step, setStep] = useState<"details" | "payment" | "success">("details")
  const [loading, setLoading] = useState(false)
  const [paymentChecking, setPaymentChecking] = useState(false)
  const [orderId, setOrderId] = useState("")
  const [copied, setCopied] = useState(false)
  const [transactionId, setTransactionId] = useState("")
  const [paymentError, setPaymentError] = useState("")

  // Customer details
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  })

  // UPI details
  const upiId = "rohithgangadar4@okhdfc"
  const whatsappNumber = "9513211698"
  const totalAmount = cartTotal + 100 + cartTotal * 0.1 // Adding shipping and tax

  // Generate UPI payment link
  const generateUPILink = () => {
    const amount = totalAmount.toFixed(2)
    const note = `Order Payment - ${orderId}`
    return `upi://pay?pa=${upiId}&pn=WeGift3D&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`
  }

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Generate order ID
    const newOrderId = `WG3D-${Date.now()}`
    setOrderId(newOrderId)
    setStep("payment")
  }

  const [copiedPhone, setCopiedPhone] = useState(false)

  const copyUPIId = () => {
    navigator.clipboard.writeText(upiId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const copyPhoneNumber = () => {
    navigator.clipboard.writeText(whatsappNumber)
    setCopiedPhone(true)
    setTimeout(() => setCopiedPhone(false), 2000)
  }

  const proceedToConfirmation = () => {
    // Skip verification, just go to success step
    setStep("success")
  }

  const completeOrder = async () => {
    try {
      // Create order in database
      const orderData = {
        customer_name: customerDetails.name,
        customer_email: customerDetails.email,
        customer_phone: customerDetails.phone,
        shipping_address: `${customerDetails.address}, ${customerDetails.city}, ${customerDetails.state} - ${customerDetails.pincode}`,
        total_amount: totalAmount,
        status: "confirmed",
        items: cart.map(item => ({
          product_id: item.product.id,
          quantity: item.quantity,
          price: item.product.price
        }))
      }

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      })

      if (response.ok) {
        setPaymentChecking(false)
        setStep("success")
        // Clear cart after successful order
        localStorage.removeItem("cart")
      }
    } catch (error) {
      console.error("Error creating order:", error)
      alert("Failed to create order. Please contact support.")
      setPaymentChecking(false)
    }
  }

  if (cart.length === 0 && step === "details") {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 px-4 max-w-7xl mx-auto text-center py-20">
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <Button onClick={() => router.push("/shop")}>Continue Shopping</Button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 px-4 max-w-4xl mx-auto pb-12">
        {/* Details Step */}
        {step === "details" && (
          <div className="fade-in-up">
            <Button
              variant="outline"
              onClick={() => router.push("/cart")}
              className="mb-6"
            >
              <ArrowLeft className="mr-2" size={18} />
              Back to Cart
            </Button>

            <h1 className="text-4xl font-bold mb-8">Checkout</h1>

            <form onSubmit={handleDetailsSubmit} className="space-y-6">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Customer Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="customer-name" className="block text-sm font-medium mb-2">Full Name *</label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={customerDetails.name}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                    />
                  </div>
                  <div>
                    <label htmlFor="customer-email" className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      id="customer-email"
                      type="email"
                      required
                      value={customerDetails.email}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, email: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                    />
                  </div>
                  <div>
                    <label htmlFor="customer-phone" className="block text-sm font-medium mb-2">Phone *</label>
                    <input
                      id="customer-phone"
                      type="tel"
                      required
                      value={customerDetails.phone}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                    />
                  </div>
                  <div>
                    <label htmlFor="customer-pincode" className="block text-sm font-medium mb-2">Pincode *</label>
                    <input
                      id="customer-pincode"
                      type="text"
                      required
                      value={customerDetails.pincode}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, pincode: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="customer-address" className="block text-sm font-medium mb-2">Address *</label>
                    <input
                      id="customer-address"
                      type="text"
                      required
                      value={customerDetails.address}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, address: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                    />
                  </div>
                  <div>
                    <label htmlFor="customer-city" className="block text-sm font-medium mb-2">City *</label>
                    <input
                      id="customer-city"
                      type="text"
                      required
                      value={customerDetails.city}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, city: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                    />
                  </div>
                  <div>
                    <label htmlFor="customer-state" className="block text-sm font-medium mb-2">State *</label>
                    <input
                      id="customer-state"
                      type="text"
                      required
                      value={customerDetails.state}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, state: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background"
                    />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span>{item.product.name} x {item.quantity}</span>
                      <span>₹{(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>₹100.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (10%)</span>
                    <span>₹{(cartTotal * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-primary">₹{totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </Card>

              <Button type="submit" className="w-full btn-primary" size="lg">
                Proceed to Payment
              </Button>
            </form>
          </div>
        )}

        {/* Payment Step */}
        {step === "payment" && (
          <div className="fade-in-up">
            <h1 className="text-4xl font-bold mb-2">Complete Payment</h1>
            <p className="text-muted-foreground mb-8">Order ID: {orderId}</p>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <QrCode size={24} className="text-primary" />
                  UPI Payment
                </h2>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="upi-id-display" className="text-sm font-medium text-muted-foreground">UPI ID</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input
                        id="upi-id-display"
                        type="text"
                        value={upiId}
                        readOnly
                        aria-label="UPI ID"
                        className="flex-1 px-4 py-2 rounded-lg border border-border bg-muted"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={copyUPIId}
                        aria-label="Copy UPI ID"
                      >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Amount to Pay</label>
                    <div className="text-3xl font-bold text-primary mt-1">
                      ₹{totalAmount.toFixed(2)}
                    </div>
                  </div>

                  <div className="pt-4">
                    <a
                      href={generateUPILink()}
                      className="block w-full"
                    >
                      <Button className="w-full btn-primary" size="lg">
                        Pay with UPI App
                      </Button>
                    </a>
                  </div>

                  <div className="text-center text-sm text-muted-foreground">
                    or scan QR code with any UPI app
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">📱 Payment Instructions</h3>
                <ol className="space-y-3 text-sm">
                  <li className="flex gap-2">
                    <span className="font-bold text-primary">1.</span>
                    <span>Click "Pay with UPI App" or copy the UPI ID above</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-primary">2.</span>
                    <span>Complete the payment of ₹{totalAmount.toFixed(2)} to <strong>{upiId}</strong></span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-primary">3.</span>
                    <span>Take a screenshot of your payment confirmation</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-primary">4.</span>
                    <span>Send the screenshot to WhatsApp number below</span>
                  </li>
                </ol>

                <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <p className="font-semibold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    WhatsApp Confirmation Required
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Send payment screenshot to:
                    </p>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={whatsappNumber}
                        readOnly
                        className="flex-1 px-4 py-2 rounded-lg border border-border bg-muted font-mono text-lg font-bold"
                        aria-label="WhatsApp number"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={copyPhoneNumber}
                      >
                        {copiedPhone ? <Check size={18} /> : <Copy size={18} />}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      You will receive order confirmation via WhatsApp within a few minutes
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <Button
                    onClick={proceedToConfirmation}
                    className="w-full"
                    size="lg"
                  >
                    <Check className="mr-2" size={18} />
                    I've Sent the Screenshot
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Success Step */}
        {step === "success" && (
          <div className="fade-in-up text-center py-12">
            <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Payment Submitted!</h1>
            <p className="text-xl text-muted-foreground mb-2">Thank you for your order</p>
            <p className="text-lg mb-8">Order ID: <span className="font-bold">{orderId}</span></p>
            
            <Card className="max-w-md mx-auto p-6 mb-8">
              <h3 className="font-bold mb-4">📱 Next Steps</h3>
              <div className="text-left space-y-4 text-sm">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <p className="font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    WhatsApp Confirmation Pending
                  </p>
                  <p className="text-muted-foreground">
                    Please send your payment screenshot to:
                  </p>
                  <p className="font-mono font-bold text-lg mt-1">{whatsappNumber}</p>
                </div>
                
                <div className="border-t pt-3">
                  <h4 className="font-semibold mb-2">Order Summary</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Customer:</span>
                      <span className="font-medium">{customerDetails.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Email:</span>
                      <span className="font-medium text-xs">{customerDetails.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Amount:</span>
                      <span className="font-bold text-primary">₹{totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    ⚠️ Your order will be confirmed once we receive and verify your payment screenshot via WhatsApp.
                  </p>
                </div>
              </div>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button 
                onClick={() => window.open(`https://wa.me/91${whatsappNumber}`, '_blank')} 
                size="lg"
                className="bg-green-600 hover:bg-green-700"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Open WhatsApp
              </Button>
              <Button onClick={() => router.push("/")} variant="outline" size="lg">
                Back to Home
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
