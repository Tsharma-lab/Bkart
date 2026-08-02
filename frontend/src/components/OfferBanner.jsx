
import { Link } from "react-router-dom";

const OfferBanner = () => {

return(

<section className="max-w-7xl mx-auto py-16">

<div className="rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-black text-white px-16 py-20 flex justify-between items-center">

<div>

<h2 className="text-5xl font-bold">

FLAT 50% OFF

</h2>

<p className="mt-5 text-xl">

Limited Time Fashion Sale

</p>

<Link
to="/products"
className="inline-block mt-8 bg-white text-black px-8 py-4 rounded-lg font-semibold"
>

Shop Now

</Link>

</div>

<img

src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800"

className="w-80 rounded-2xl"

alt=""

/>

</div>

</section>

);

};

export default OfferBanner;