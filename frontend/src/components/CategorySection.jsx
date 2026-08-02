
import { Link } from "react-router-dom";

const categories = [

{
name:"Shoes",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
},

{
name:"Men",
image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
},

{
name:"Women",
image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600"
},

{
name:"Bags",
image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
},

{
name:"Watches",
image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600"
},

{
name:"Electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
}

];

const CategorySection = () => {

return(

<section className="max-w-7xl mx-auto py-20">

<div className="flex justify-between items-center mb-12">

<h2 className="text-4xl font-bold">

Shop By Category

</h2>

<Link
to="/products"
className="text-purple-600 font-semibold hover:underline"
>

View All →

</Link>

</div>

<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

{categories.map((item,index)=>(

<Link

key={index}

to={`/products?category=${item.name}`}

className="group"

>

<div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

<div className="overflow-hidden">

<img

src={item.image}

alt={item.name}

className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"

/>

</div>

<div className="py-5 text-center">

<h3 className="font-bold text-lg">

{item.name}

</h3>

<p className="text-gray-500 text-sm mt-2">

Explore Collection

</p>

</div>

</div>

</Link>

))}

</div>

</section>

);

};

export default CategorySection;