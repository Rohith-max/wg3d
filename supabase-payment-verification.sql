-- Create payment_verifications table for tracking UPI payments
CREATE TABLE IF NOT EXISTS payment_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id TEXT NOT NULL,
  transaction_id TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  upi_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, verified, failed
  verified_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_payment_verifications_order_id ON payment_verifications(order_id);
CREATE INDEX IF NOT EXISTS idx_payment_verifications_transaction_id ON payment_verifications(transaction_id);
CREATE INDEX IF NOT EXISTS idx_payment_verifications_status ON payment_verifications(status);

-- Enable RLS
ALTER TABLE payment_verifications ENABLE ROW LEVEL SECURITY;

-- Create policy to allow service role access
CREATE POLICY "Service role can manage payment verifications"
  ON payment_verifications
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
