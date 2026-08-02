
import React from 'react'

import { NavLink } from "react-router-dom";

import {
    FaTachometerAlt,
    FaBoxOpen,
    FaPlusCircle,
    FaShoppingCart,
    FaUsers,
    FaSignOutAlt
} from "react-icons/fa";

const Sidebar = () => {
    const menu = [{
        title: "Dashboard",
        icon: <FaTachometerAlt />,
        path: "/admin"
    },

    {
        title: "Add Product",
        icon: <FaPlusCircle />,
        path: "/admin/add-product"
    },

    {
        title: "Products",
        icon: <FaBoxOpen />,
        path: "/admin/products"
    },

    {
        title: "Orders",
        icon: <FaShoppingCart />,
        path: "/admin/orders"
    },

    {
        title: "Users",
        icon: <FaUsers />,
        path: "/admin/users"
    }

    ];
      return (

        <div className="w-72 min-h-screen bg-slate-900 text-white">

            <h1 className="text-3xl font-bold text-center py-8 border-b border-slate-700">

                B-KART

            </h1>

            <div className="mt-8">

                {

                    menu.map((item) => (

                        <NavLink

                            key={item.title}

                            to={item.path}

                            className={({ isActive }) =>

                                `flex items-center gap-4 px-8 py-4 transition-all

                                ${isActive

                                    ? "bg-blue-600"

                                    : "hover:bg-slate-800"

                                }`

                            }

                        >

                            <span className="text-xl">

                                {item.icon}

                            </span>

                            <span>

                                {item.title}

                            </span>

                        </NavLink>

                    ))

                }

            </div>

            <div className="absolute bottom-0 w-72">

                <button

                    className="flex items-center gap-4 px-8 py-5 w-full hover:bg-red-600 transition"

                >

                    <FaSignOutAlt />

                    Logout

                </button>

            </div>

        </div>

    );

};

export default Sidebar;