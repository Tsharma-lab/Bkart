


import razorpay from "../config/razorpay.js";

export const createRazorpayOrder = async (req, res) => {
    console.log("BODY:", req.body);

    try {
        const { amount } = req.body;

        if (!amount) {
            return res.status(400).json({
                success: false,
                message: "amount is required"
            });
        }

        console.log("Amount:", amount);

        const options = {
            amount: Number(amount) * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);

        return res.json({
            success: true,
            order
        });

    } catch (error) {
        console.log("ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
import razorpay from "../config/razorpay.js";

export const createRazorpayOrder = async (req, res) => {
    console.log("BODY:", req.body);

    try {
        const { amount } = req.body;

        if (!amount) {
            return res.status(400).json({
                success: false,
                message: "amount is required"
            });
        }

        console.log("Amount:", amount);

        const options = {
            amount: Number(amount) * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);

        return res.json({
            success: true,
            order
        });

    } catch (error) {
        console.log("ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};