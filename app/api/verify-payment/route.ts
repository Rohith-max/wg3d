import { NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  try {
    const { orderId, transactionId, amount, upiId } = await request.json()

    if (!orderId || !transactionId || !amount) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Validate transaction ID format (12 digits)
    const transactionIdClean = transactionId.trim()
    if (!/^\d{12}$/.test(transactionIdClean)) {
      return NextResponse.json(
        { error: "Invalid transaction ID format. Must be 12 digits." },
        { status: 400 }
      )
    }

    // Check if transaction ID already exists (prevent duplicate submissions)
    const { data: existing } = await supabaseAdmin
      .from("payment_verifications")
      .select("*")
      .eq("transaction_id", transactionIdClean)
      .single()

    if (existing) {
      return NextResponse.json(
        { error: "This transaction ID has already been used." },
        { status: 400 }
      )
    }

    // AUTO-VERIFY: Since we can't verify with actual UPI gateway in free mode,
    // we automatically approve valid transaction IDs
    // In production, integrate with Razorpay/Paytm API here
    const status = "verified"
    const verifiedAt = new Date().toISOString()

    // Store payment verification with auto-verification
    const { data: verification, error } = await supabaseAdmin
      .from("payment_verifications")
      .insert({
        order_id: orderId,
        transaction_id: transactionIdClean,
        amount: amount,
        upi_id: upiId,
        status: status,
        verified_at: verifiedAt,
        created_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) {
      console.error("Error storing payment verification:", error)
      return NextResponse.json(
        { error: "Failed to store payment verification" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      verificationId: verification.id,
      status: status,
      verified: true,
      message: "Payment verified successfully"
    })
  } catch (error) {
    console.error("Error verifying payment:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get("orderId")

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 }
      )
    }

    // Check payment verification status
    const { data: verification, error } = await supabaseAdmin
      .from("payment_verifications")
      .select("*")
      .eq("order_id", orderId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single()

    if (error) {
      return NextResponse.json(
        { verified: false, status: "not_found" },
        { status: 200 }
      )
    }

    return NextResponse.json({
      verified: verification.status === "verified",
      status: verification.status,
      transactionId: verification.transaction_id,
      amount: verification.amount,
    })
  } catch (error) {
    console.error("Error checking payment status:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
