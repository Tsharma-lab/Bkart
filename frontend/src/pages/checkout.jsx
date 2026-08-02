import { useState } from "react";
import { useCart } from "../context/cartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const Checkout = () => {

  const navigate = useNavigate();

  const { cartItems } = useCart();

  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value,
    });
  };

  const handleContinue = () => {

    // Basic Validation

    if (
      !shippingInfo.fullName ||
      !shippingInfo.phone ||
      !shippingInfo.email ||
      !shippingInfo.address ||
      !shippingInfo.city ||
      !shippingInfo.state ||
      !shippingInfo.pincode
    ) {

      alert("Please fill all shipping details.");

      return;

    }

    // Later we'll send this to backend

    navigate("/payment", {
  state: {
    shippingInfo,
  },
});

  };
  return (
<div className="max-w-7xl mx-auto px-8 py-10">

<h1 className="text-4xl font-bold mb-10">
Checkout
</h1>

<div className="grid lg:grid-cols-3 gap-10">

{/* LEFT */}

<div className="lg:col-span-2 bg-white shadow-lg rounded-xl p-8">

<h2 className="text-2xl font-semibold mb-6">
Shipping Address
</h2>

<div className="grid md:grid-cols-2 gap-5">

<input
type="text"
name="fullName"
placeholder="Full Name"
value={shippingInfo.fullName}
onChange={handleChange}
className="border rounded-lg p-3"
/>

<input
type="text"
name="phone"
placeholder="Phone Number"
value={shippingInfo.phone}
onChange={handleChange}
className="border rounded-lg p-3"
/>

<input
type="email"
name="email"
placeholder="Email"
value={shippingInfo.email}
onChange={handleChange}
className="border rounded-lg p-3 md:col-span-2"
/>

<input
type="text"
name="address"
placeholder="Address"
value={shippingInfo.address}
onChange={handleChange}
className="border rounded-lg p-3 md:col-span-2"
/>

<input
type="text"
name="city"
placeholder="City"
value={shippingInfo.city}
onChange={handleChange}
className="border rounded-lg p-3"
/>

<input
type="text"
name="state"
placeholder="State"
value={shippingInfo.state}
onChange={handleChange}
className="border rounded-lg p-3"
/>

<input
type="text"
name="pincode"
placeholder="Pincode"
value={shippingInfo.pincode}
onChange={handleChange}
className="border rounded-lg p-3"
/>

<input
type="text"
name="country"
placeholder="Country"
value={shippingInfo.country}
onChange={handleChange}
className="border rounded-lg p-3"
/>

</div>

</div>

{/* RIGHT */}

<div className="bg-white shadow-lg rounded-xl p-8 h-fit sticky top-10">

<h2 className="text-2xl font-semibold mb-5">
Order Summary
</h2>

{cartItems.map(item => (

<div
key={item._id}
className="flex justify-between mb-4"
>

<div>

<p className="font-medium">
{item.name}
</p>

<p className="text-gray-500">

₹ {item.price} × {item.quantity}

</p>

</div>

<p className="font-semibold">

₹ {item.price * item.quantity}

</p>

</div>

))}

<hr className="my-5"/>

<div className="flex justify-between">

<span>Subtotal</span>

<span>₹ {total}</span>

</div>

<div className="flex justify-between mt-3">

<span>Delivery</span>

<span className="text-green-600">
FREE
</span>

</div>

<hr className="my-5"/>

<div className="flex justify-between text-2xl font-bold">

<span>Total</span>

<span>₹ {total}</span>

</div>

<button

onClick={handleContinue}

className="w-full mt-8 bg-black text-white py-4 rounded-xl hover:bg-gray-800"

>

Continue to Payment

</button>

</div>

</div>

</div>

);
};

export default Checkout;