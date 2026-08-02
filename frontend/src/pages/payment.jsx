
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cartContext";
import axios from "axios";
import { useLocation } from "react-router-dom";

const Payment = () => {

  const navigate = useNavigate();
  const location = useLocation();

const { shippingInfo } = location.state || {};

  const { cartItems, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {

  try {

    const orderData = {

      // Replace with logged-in user id later
      user: "68763ab81d9e0f13c6f81a5b",

      shippingInfo,

      paymentMethod,

      totalPrice: total,

      orderItems: cartItems.map(item => ({

        product: item._id,

        name: item.name,

        image: item.images[0]?.url,

        quantity: item.quantity,

        price: item.price,

      })),

    };

    const { data } = await axios.post(
      "http://localhost:5000/api/v1/order/create",
      orderData
    );

    if (data.success) {

      alert("Order Placed Successfully 🎉");

      clearCart();

      navigate("/success");

    }

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message || "Order Failed"
    );

  }

};

  return (

    <div className="max-w-5xl mx-auto px-8 py-10">

      <h1 className="text-4xl font-bold mb-10">
        Payment
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Payment Options */}

        <div className="bg-white rounded-xl shadow-lg p-8">

          <h2 className="text-2xl font-semibold mb-6">
            Select Payment Method
          </h2>

          <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer mb-4">

            <input
              type="radio"
              checked={paymentMethod === "COD"}
              onChange={() => setPaymentMethod("COD")}
            />

            Cash On Delivery

          </label>

          <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer mb-4">

            <input
              type="radio"
              checked={paymentMethod === "RAZORPAY"}
              onChange={() => setPaymentMethod("RAZORPAY")}
            />

            Razorpay

          </label>

          <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer">

            <input
              type="radio"
              checked={paymentMethod === "UPI"}
              onChange={() => setPaymentMethod("UPI")}
            />

            UPI

          </label>

        </div>

        {/* Summary */}

        <div className="bg-white rounded-xl shadow-lg p-8">

          <h2 className="text-2xl font-semibold mb-6">
            Order Summary
          </h2>

          {cartItems.map(item => (

            <div
              key={item._id}
              className="flex justify-between mb-3"
            >

              <span>

                {item.name} × {item.quantity}

              </span>

              <span>

                ₹ {item.price * item.quantity}

              </span>

            </div>

          ))}

          <hr className="my-5"/>

          <div className="flex justify-between text-2xl font-bold">

            <span>Total</span>

            <span>₹ {total}</span>

          </div>

          <button

            onClick={placeOrder}

            className="w-full mt-8 bg-green-600 text-white py-4 rounded-xl hover:bg-green-700"

          >

            Place Order

          </button>

        </div>

      </div>

    </div>

  );

};

export default Payment;