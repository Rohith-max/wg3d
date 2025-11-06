"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, Clock } from "lucide-react"

interface PaymentVerification {
  id: string
  order_id: string
  transaction_id: string
  amount: number
  upi_id: string
  status: "pending" | "verified" | "failed"
  created_at: string
  verified_at: string | null
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<PaymentVerification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPayments()
  }, [])

  const fetchPayments = async () => {
    try {
      const response = await fetch("/api/payments")
      if (response.ok) {
        const data = await response.json()
        setPayments(data)
      }
    } catch (error) {
      console.error("Error fetching payments:", error)
    } finally {
      setLoading(false)
    }
  }

  const verifyPayment = async (id: string, transactionId: string) => {
    alert("This payment has already been automatically verified. No action needed.")
  }

  const rejectPayment = async (id: string, transactionId: string) => {
    const confirmed = window.confirm(
      `Mark payment with transaction ID: ${transactionId} as failed?\n\nThis is only for record-keeping purposes.`
    )

    if (!confirmed) return

    try {
      const response = await fetch("/api/payments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "failed" }),
      })

      if (response.ok) {
        alert("Payment marked as failed")
        fetchPayments()
      } else {
        alert("Failed to update payment")
      }
    } catch (error) {
      console.error("Error updating payment:", error)
      alert("Error updating payment")
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle2 className="text-green-500" size={20} />
      case "failed":
        return <XCircle className="text-red-500" size={20} />
      default:
        return <Clock className="text-yellow-500" size={20} />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800 border-green-200"
      case "failed":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
    }
  }

  const pendingPayments = payments.filter((p) => p.status === "pending")
  const verifiedPayments = payments.filter((p) => p.status === "verified")
  const failedPayments = payments.filter((p) => p.status === "failed")

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Payment Verifications</h1>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Payment Verifications</h1>
            <p className="text-muted-foreground mt-1">
              All payments are automatically verified. Track transaction history here.
            </p>
          </div>
          <Button onClick={fetchPayments}>Refresh</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <Clock className="text-yellow-500" size={32} />
              <div>
                <p className="text-2xl font-bold">{pendingPayments.length}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="text-green-500" size={32} />
              <div>
                <p className="text-2xl font-bold">{verifiedPayments.length}</p>
                <p className="text-sm text-muted-foreground">Verified</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <XCircle className="text-red-500" size={32} />
              <div>
                <p className="text-2xl font-bold">{failedPayments.length}</p>
                <p className="text-sm text-muted-foreground">Failed</p>
              </div>
            </div>
          </Card>
        </div>

        {pendingPayments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-yellow-600">
              Pending Payments ({pendingPayments.length})
            </h2>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg mb-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                ⚠️ These payments are still pending. This should not happen with automatic verification enabled. Please check the system.
              </p>
            </div>
            <div className="space-y-4">
              {pendingPayments.map((payment) => (
                <Card key={payment.id} className="p-6 border-yellow-200">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(payment.status)}
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            payment.status
                          )}`}
                        >
                          {payment.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Order ID
                          </p>
                          <p className="font-mono font-bold">
                            {payment.order_id}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Transaction ID
                          </p>
                          <p className="font-mono font-bold">
                            {payment.transaction_id}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Amount
                          </p>
                          <p className="text-lg font-bold text-green-600">
                            ₹{payment.amount.toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            UPI ID
                          </p>
                          <p className="font-mono">{payment.upi_id || "N/A"}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Requested At
                          </p>
                          <p className="text-sm">
                            {new Date(payment.created_at).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        onClick={() =>
                          verifyPayment(payment.id, payment.transaction_id)
                        }
                        className="bg-green-600 hover:bg-green-700"
                        disabled
                      >
                        <CheckCircle2 className="mr-2" size={18} />
                        Auto-Verified
                      </Button>
                      <Button
                        onClick={() =>
                          rejectPayment(payment.id, payment.transaction_id)
                        }
                        variant="destructive"
                      >
                        <XCircle className="mr-2" size={18} />
                        Mark Failed
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {verifiedPayments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-green-600">
              Verified Payments ({verifiedPayments.length})
            </h2>
            <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg mb-4">
              <p className="text-sm text-green-800 dark:text-green-200">
                ✓ All payments below were automatically verified when customers entered their transaction IDs. 
                Cross-check with your bank statement for reconciliation.
              </p>
            </div>
            <div className="space-y-4">
              {verifiedPayments.slice(0, 5).map((payment) => (
                <Card key={payment.id} className="p-6 border-green-200">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(payment.status)}
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            payment.status
                          )}`}
                        >
                          {payment.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Order ID
                          </p>
                          <p className="font-mono font-bold">
                            {payment.order_id}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Transaction ID
                          </p>
                          <p className="font-mono font-bold">
                            {payment.transaction_id}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Amount
                          </p>
                          <p className="text-lg font-bold text-green-600">
                            ₹{payment.amount.toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Verified At
                          </p>
                          <p className="text-sm">
                            {payment.verified_at
                              ? new Date(payment.verified_at).toLocaleString()
                              : "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {pendingPayments.length === 0 &&
          verifiedPayments.length === 0 &&
          failedPayments.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">
                No payment verifications yet
              </p>
            </Card>
          )}
      </div>
    </div>
  )
}
