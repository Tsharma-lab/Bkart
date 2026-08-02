
import { Link } from "react-router-dom";



const ProductCard = ({ product }) => {

    return (
        <Link to={`/product/${product._id}`}>

            {/* Entire Product Card */}





            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer">

                <img
                    src={product.images[0]?.url}
                    alt={product.name}
                    className="w-full h-60 object-cover"
                />

                <div className="p-4">

                    <h2 className="text-lg font-semibold">

                        {product.name}

                    </h2>

                    <p className="text-gray-500 mt-1">

                        {product.brand}

                    </p>

                    <p className="text-blue-600 font-bold text-xl mt-3">

                        ₹ {product.price}

                    </p>

                    <button
                        className="w-full mt-4 bg-black text-white py-2 rounded-lg hover:bg-gray-800"
                    >
                        View Product
                    </button>

                </div>

            </div>

        </Link>

    );

}

export default ProductCard;