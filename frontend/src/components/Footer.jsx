
import { Link } from "react-router-dom";
import {
FaFacebook,
FaInstagram,
FaTwitter,
FaLinkedin
} from "react-icons/fa";

const Footer = () => {

return(

<footer className="bg-black text-white">

<div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-4 gap-10">

<div>

<h2 className="text-4xl font-bold">

B-Kart

</h2>

<p className="text-gray-400 mt-5">

Premium Shopping Experience

</p>

<div className="flex gap-5 mt-6 text-2xl">

<FaFacebook/>

<FaInstagram/>

<FaTwitter/>

<FaLinkedin/>

</div>

</div>

<div>

<h3 className="font-bold text-xl mb-5">

Quick Links

</h3>

<div className="space-y-3">

<Link to="/">Home</Link><br/>

<Link to="/products">Products</Link><br/>

<Link to="/cart">Cart</Link><br/>

<Link to="/checkout">Checkout</Link>

</div>

</div>

<div>

<h3 className="font-bold text-xl mb-5">

Customer Care

</h3>

<p className="text-gray-400">

Shipping

</p>

<p className="text-gray-400">

Returns

</p>

<p className="text-gray-400">

Privacy Policy

</p>

<p className="text-gray-400">

Terms & Conditions

</p>

</div>

<div>

<h3 className="font-bold text-xl mb-5">

Contact

</h3>

<p>

📍 Ghaziabad, India

</p>

<p className="mt-2">

📞 +91 XXXXX XXXXX

</p>

<p className="mt-2">

✉ support@bkart.com

</p>

</div>

</div>

<hr className="border-gray-800"/>

<div className="text-center py-6 text-gray-500">

© 2026 B-Kart. All Rights Reserved.

</div>

</footer>

);

};

export default Footer;