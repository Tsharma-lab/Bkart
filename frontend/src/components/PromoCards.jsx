
import { Link } from "react-router-dom";

const promoData = [

  {
    title: "Summer Collection",
    subtitle: "UP TO 50% OFF",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
    color: "from-pink-500 to-purple-600",
  },

  {
    title: "Men's Fashion",
    subtitle: "NEW ARRIVALS",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
    color: "from-blue-500 to-indigo-700",
  },

  {
    title: "Accessories",
    subtitle: "TRENDING NOW",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
    color: "from-orange-500 to-red-600",
  }

];

const PromoCards = () => {

  return (

    <section className="max-w-7xl mx-auto py-16">

      <div className="grid md:grid-cols-3 gap-8">

        {promoData.map((item, index) => (

          <Link
            to="/products"
            key={index}
            className="group"
          >

            <div className="relative rounded-3xl overflow-hidden shadow-xl h-80">

              <img
                src={item.image}
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div
                className={`absolute inset-0 bg-gradient-to-t ${item.color} opacity-60`}
              ></div>

              <div className="absolute inset-0 flex flex-col justify-end p-8">

                <p className="text-white uppercase tracking-widest text-sm">

                  {item.subtitle}

                </p>

                <h2 className="text-white text-3xl font-bold mt-2">

                  {item.title}

                </h2>

                <button
                  className="mt-6 bg-white text-black px-6 py-3 rounded-xl font-semibold w-fit hover:bg-gray-200 transition"
                >

                  Shop Now →

                </button>

              </div>

            </div>

          </Link>

        ))}

      </div>

    </section>

  );

};

export default PromoCards;