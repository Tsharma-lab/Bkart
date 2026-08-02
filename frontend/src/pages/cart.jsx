
import { useCart } from "../context/cartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {

    const {
        cartItems,
        increaseQty,
        decreaseQty,
        removeFromCart,
    } = useCart();
    const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
);
    const navigate = useNavigate();

    return (
        <div className="max-w-7xl mx-auto px-8 py-10">

            <h1 className="text-4xl font-bold mb-8">
                Shopping Cart
            </h1>

            {cartItems.length === 0 ? (

                <h2 className="text-2xl text-gray-500">
                    Your Cart is Empty
                </h2>

            ) : (

                <div className="grid lg:grid-cols-3 gap-10">

                    {/* LEFT */}

                    <div className="lg:col-span-2 space-y-6">

                        {cartItems.map(item => (

                            <div
                                key={item._id}
                                className="flex items-center justify-between bg-white shadow-lg rounded-xl p-6"
                            >

                                {/* Image */}

                                <img
                                    src={item.images[0]?.url}
                                    className="w-32 h-32 object-cover rounded-lg"
                                />

                                {/* Details */}

                                <div className="flex-1 ml-8">

                                    <h2 className="text-2xl font-semibold">
                                        {item.name}
                                    </h2>

                                    <p className="text-gray-500 mt-2">
                                        {item.brand}
                                    </p>

                                    <p className="text-2xl text-blue-600 font-bold mt-3">
                                        ₹ {item.price}
                                    </p>

                                </div>

                                {/* Quantity */}

                                <div className="flex items-center gap-3">

                                    <button
                                        onClick={() => decreaseQty(item._id)}
                                        className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300"
                                    >
                                        -
                                    </button>

                                    <span className="text-xl font-bold">
                                        {item.quantity}
                                    </span>

                                    <button
                                        onClick={() => increaseQty(item._id)}
                                        className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300"
                                    >
                                        +
                                    </button>

                                </div>

                                {/* Remove */}

                                <button
                                    onClick={() => removeFromCart(item._id)}
                                    className="ml-8 text-red-600 hover:text-red-700 font-semibold"
                                >
                                    Remove
                                </button>

                            </div>

                        ))}

                    </div>

                    {/* RIGHT */}

                    <div className="bg-white shadow-xl rounded-xl p-8 h-fit sticky top-10">

                        <h2 className="text-2xl font-bold mb-6">
                            Order Summary
                        </h2>

                        <div className="flex justify-between mb-4">

                            <span>
                                Subtotal
                            </span>

                            <span>
                                ₹ {total}
                            </span>

                        </div>

                        <div className="flex justify-between mb-4">

                            <span>
                                Delivery
                            </span>

                            <span className="text-green-600">
                                FREE
                            </span>

                        </div>

                        <hr className="my-5" />

                        <div className="flex justify-between text-2xl font-bold">

                            <span>Total</span>

                            <span>
                                ₹ {total}
                            </span>

                        </div>

                        <button
                        onClick={() => navigate("/checkout")}
                            className="w-full mt-8 bg-black text-white py-4 rounded-xl hover:bg-gray-800"
                        >
                            Proceed to Checkout
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
};
export default Cart;
