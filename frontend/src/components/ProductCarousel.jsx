
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaHeart, FaStar } from "react-icons/fa";
import { useCart } from "../context/cartContext";

const ProductCarousel = ({ title }) => {

  const [products, setProducts] = useState([]);

  const { addToCart } = useCart();

  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts = async () => {

    try {

      const { data } = await axios.get(
        "http://localhost:5000/api/v1/product/all"
      );

      setProducts(data.products);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <section className="max-w-7xl mx-auto py-14">

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-4xl font-bold">

          {title}

        </h2>

        <Link
          to="/products"
          className="text-purple-600 font-semibold"
        >

          View All →

        </Link>

      </div>

      <div className="flex gap-7 overflow-x-auto scrollbar-hide pb-5">

        {products.map(product => (

          <div
            key={product._id}
            className="min-w-[280px] bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >

            <div className="relative">

              <img
                src={product.images[0]?.url}
                alt={product.name}
                className="h-72 w-full object-cover hover:scale-105 transition"
              />

              <button
                className="absolute top-4 right-4 bg-white rounded-full p-3 shadow"
              >

                <FaHeart />

              </button>

              <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded">

                NEW

              </div>

            </div>

            <div className="p-5">

              <h3 className="font-bold text-xl">

                {product.name}

              </h3>

              <p className="text-gray-500 mt-2">

                {product.brand}

              </p>

              <div className="flex items-center gap-2 mt-3">

                <FaStar className="text-yellow-500"/>

                <FaStar className="text-yellow-500"/>

                <FaStar className="text-yellow-500"/>

                <FaStar className="text-yellow-500"/>

                <FaStar className="text-yellow-500"/>

              </div>

              <div className="flex items-center gap-3 mt-4">

                <span className="text-2xl font-bold">

                  ₹{product.price}

                </span>

                <span className="line-through text-gray-400">

                  ₹{Math.floor(product.price*1.2)}

                </span>

              </div>

              <button

                onClick={() => addToCart(product)}

                className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-purple-700"

              >

                Add To Cart

              </button>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

};

export default ProductCarousel;