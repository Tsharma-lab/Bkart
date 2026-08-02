import React from 'react'

const navbar = () => {
  return (
    <div>
      <nav className="bg-pink-500 text-white p-4">
        <div className="flex items-centre justify-between ">
            <div className="img m-0 p-0">
                <img src="https://img.clevup.in/364810/cat/370414_cat-1712117994522.png?height=200&format=webp" alt="" srcset="" />
            </div>
            <h1>
                <div className="text-2X1 font-bold">
                    BKart
                </div>
            </h1>
           <div className="flex gap-5px">
             <a href="/" className="href">
            Home
            </a>
            <a href="/login" className="href">
            Login
            </a>
           </div>
            <div className="img">
                <img src="https://img.clevup.in/364810/cat/370414_cat-1712117994522.png?height=200&format=webp" alt=""  className="h-5 p-0 pl-0" />
            </div>
        </div>
      </nav>

    </div>
  )
}

export default navbar
