
import { Link } from "react-router-dom";

const OrderSuccess = () => {

  const orderId =
    "ORD" + Math.floor(Math.random() * 1000000);

  return (

    <div className="flex flex-col justify-center items-center h-screen">

      <h1 className="text-6xl">
        🎉
      </h1>

      <h2 className="text-4xl font-bold mt-5">
        Order Placed Successfully
      </h2>

      <p className="mt-4 text-gray-500">

        Order ID : {orderId}

      </p>

      <p className="mt-3">

        Thank you for shopping with us.

      </p>

      <Link

        to="/products"

        className="mt-8 bg-black text-white px-8 py-3 rounded-lg"

      >

        Continue Shopping

      </Link>

    </div>

  );

};

export default OrderSuccess;