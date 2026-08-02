
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/cartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ProdDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `http://localhost:5000/api/v1/product/${id}`
      );

      if (data.success) {
        setProduct(data.product);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <h1 className="text-center text-2xl mt-20">
        Loading...
      </h1>
    );
  }

  if (!product) {
    return (
      <h1 className="text-center text-2xl mt-20">
        Product Not Found
      </h1>
    );
  }
  const handleAddToCart = () => {
    console.log("Add To Cart Clicked");
    addToCart(product, quantity);
    navigate("/cart");
  };

  const handleBuyNow = () => {
  addToCart(product, quantity);
  navigate("/checkout");
};

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Left Side */}

        <div>

          <img
            src={product.images[0]?.url}
            alt={product.name}
            className="w-full rounded-xl shadow-lg"
          />

        </div>

        {/* Right Side */}

        <div>

          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          <p className="text-gray-500 mt-2 text-lg">
            {product.brand}
          </p>

          <p className="text-blue-600 text-3xl font-bold mt-5">
            ₹ {product.price}
          </p>

          <p className="mt-6 text-gray-700 leading-7">
            {product.description}
          </p>

          <p className="mt-5">
            <span className="font-semibold">
              Category :
            </span>{" "}
            {product.category}
          </p>

          <p className="mt-2">
            <span className="font-semibold">
              Stock :
            </span>{" "}
            {product.stock}
          </p>

          {/* Quantity */}

          <div className="flex items-center gap-5 mt-8">

            <button
              onClick={() =>
                quantity > 1 &&
                setQuantity(quantity - 1)
              }
              className="bg-gray-200 px-4 py-2 rounded text-xl"
            >
              -
            </button>

            <span className="text-xl font-bold">
              {quantity}
            </span>

            <button
              onClick={() =>
                quantity < product.stock &&
                setQuantity(quantity + 1)
              }
              className="bg-gray-200 px-4 py-2 rounded text-xl"
            >
              +
            </button>

          </div>

          {/* Buttons */}

          <div className="flex gap-5 mt-10">

            <button
            onClick={handleAddToCart}
              className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800"
            >
              Add To Cart
            </button>

            <button
            onClick={handleBuyNow}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProdDetails;