
import Order from "../usermodules/orderModel.js";


export const createOrder = async (req, res) => {
    console.log("✅ createOrder controller reached");

    try {

        const {

            user,
            orderItems,
            shippingInfo,
            paymentMethod,
            totalPrice,

        } = req.body;

        const order = await Order.create({

            user,
            orderItems,
            shippingInfo,
            paymentMethod,
            totalPrice,

        });

        res.status(201).json({

            success: true,
            message: "Order Created Successfully",
            order,

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
            stack: error.stack
        });

    }



};


// =============================
// Get Single Order
// =============================

export const getSingleOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({

                success: false,
                message: "Order Not Found",

            });

        }

        res.status(200).json({

            success: true,
            order,

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message,

        });

    }

};


// =============================
// Get All Orders
// =============================

export const getAllOrders = async (req, res) => {

    try {

        const orders = await Order.find();

        res.status(200).json({

            success: true,
            orders,

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message,

        });

    }

};


// =============================
// Update Order Status
// =============================

export const updateOrderStatus = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({

                success: false,
                message: "Order Not Found",

            });

        }

        order.orderStatus = req.body.status;

        await order.save();

        res.status(200).json({

            success: true,
            message: "Order Updated",

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message,

        });

    }

};