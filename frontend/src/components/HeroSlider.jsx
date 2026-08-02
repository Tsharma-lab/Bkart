
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const slides = [

{
image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600",
title:"Summer Collection"
},

{
image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600",
title:"New Arrivals"
},

{
image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1600",
title:"Fashion Sale"
}

];

export default function HeroSlider(){

return(

<Swiper

modules={[Autoplay]}

autoplay={{
delay:3000
}}

loop

>

{slides.map((item,index)=>(

<SwiperSlide key={index}>

<div
className="relative h-[650px]"
>

<img

src={item.image}

className="w-full h-full object-cover"

/>

<div className="absolute inset-0 bg-black/40 flex items-center">

<div className="ml-24">

<h1 className="text-7xl text-white font-bold">

{item.title}

</h1>

<button className="mt-10 bg-purple-600 text-white px-10 py-5 rounded-xl">

Shop Now

</button>

</div>

</div>

</div>

</SwiperSlide>

))}

</Swiper>

);

}