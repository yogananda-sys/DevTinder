const express = require("express");
const { userAuth } = require("../middlewares/auth");
const paymentRouter = express.Router();
const razorpay = require("../utils/razorpay");
const Payment = require("../models/payment");
const User = require("../models/user");
const { membershipAmount } = require("../utils/constants");

paymentRouter.post("/payment/create", userAuth, async (req, res) => {
  try {
    console.log(req.body);
    const { membershipType, amount } = req.body;
    const { firstName, lastName, emailId } = req.user;

    const order = await razorpay.orders.create({
      //amount: membershipAmount[membershipType] * 100, // Amount is in currency subunits.
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt#1",
      notes: {
        firstName,
        lastName,
        emailId,
        membershipType: membershipType,
      },
    });
    console.log(order);
    const payment = new Payment({
      userId: req.user._id,
      orderId: order.id,
      status: order.status,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      notes: order.notes,
    });

    const savedPayments = await payment.save();
    res.json({ ...savedPayments.toJSON(), keyId: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    console.error("Razorpay Error:", {
      statusCode: err.statusCode,
      code: err.error?.code,
      description: err.error?.description,
      reason: err.error?.reason,
      metadata: err.error?.metadata,
    });
    return res.status(500).json({
      success: false,
      msg: err.error?.description || err.message,
    });
  }
});

module.exports = paymentRouter;
