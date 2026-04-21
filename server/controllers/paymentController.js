import Razorpay from 'razorpay';
import asyncHandler from 'express-async-handler';
import crypto from 'crypto';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,    // Ensure this is set correctly in your .env file
  key_secret: process.env.RAZORPAY_SECRET,  // Ensure this is set correctly in your .env file
});

// Create Razorpay order
const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { amount } = req.body;  // Get the amount from the request

  // Razorpay order options
  const options = {
    amount: amount * 100,  // Amount in paise (smallest unit)
    currency: 'INR',
    receipt: `receipt_${Date.now()}`,  // Unique receipt ID
  };

  try {
    // Create the order via Razorpay API
    const order = await razorpay.orders.create(options);
    res.status(200).json(order);  // Respond with the created order
  } catch (error) {
    res.status(500).json({ message: 'Error creating Razorpay order', error });
  }
});

// Verify Razorpay payment
const verifyPayment = asyncHandler(async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  // Generate the expected signature
  const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_SECRET);
  hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`);
  const generatedSignature = hmac.digest('hex');

  // Verify the signature
  if (generatedSignature === razorpay_signature) {
    res.status(200).json({ success: true, message: 'Payment verified' });
  } else {
    res.status(400).json({ success: false, message: 'Invalid signature' });
  }
});

export { createRazorpayOrder, verifyPayment };
