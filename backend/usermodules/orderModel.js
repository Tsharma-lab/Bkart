
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(

{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },

    orderItems:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product",
                required:true,
            },

            name:String,

            image:String,

            quantity:Number,

            price:Number,
        }
    ],

    shippingInfo:{

        fullName:String,

        phone:String,

        email:String,

        address:String,

        city:String,

        state:String,

        pincode:String,

        country:String,
    },

    paymentMethod:{
        type:String,
        enum:["COD","RAZORPAY","UPI"],
        default:"COD",
    },

    paymentStatus:{
        type:String,
        enum:["Pending","Paid"],
        default:"Pending",
    },

    totalPrice:{
        type:Number,
        required:true,
    },

    orderStatus:{
        type:String,
        enum:[
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled",
        ],
        default:"Processing",
    },

},
{
    timestamps:true,
}

);

export default mongoose.model("Order",orderSchema);