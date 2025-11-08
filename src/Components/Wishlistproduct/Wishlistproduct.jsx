import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { Button } from "@heroui/react";
import { Link } from "react-router-dom";
// import axios from "axios";
import {Addtocart } from "../../utils/Addtocart";
import { Deletefromwishlist } from "../../utils/Deletefromwishlist";

export default function Wishlistproduct({ product }) {
   const [liked, setLiked] = useState(true);
  const [addload, setaddload] = useState(false)

  const [deletewishlistload, setdeletewishlistload] = useState(false)
  
  
  
  
    return (
      <div className="relative mx-auto mt-11 w-80 overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-md transition-all duration-300  mb-5">
        {/* Wishlist Icon */}
        <button
          onClick={async()=>{await Deletefromwishlist(product._id,setdeletewishlistload);setLiked(false);}}
          disabled={ deletewishlistload}
          className={`absolute top-3 right-3 z-10 rounded-full p-2 shadow-md transition-all duration-300 
            ${
              liked
                && "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400"
                
            } 
            ${ deletewishlistload ? "opacity-70 cursor-not-allowed" : ""}
          `}
          title="Add to Wishlist"
        >
          { deletewishlistload ? (
            <i className="fa-solid fa-spinner fa-spin text-gray-600 dark:text-gray-300"></i>
          ) : (
            <FaHeart size={18} className="transition-transform duration-300 hover:scale-110" />
          )}
        </button>
  
        {/* Product Image */}
        <Link to={"/product/"+product._id}>
        <div className="overflow-hidden">
          <img
            className="w-full h-96 object-cover duration-300 hover:scale-110"
            src={product.imageCover}
            alt="Product"
          />
        </div>
  
        {/* Content */}
        <div className="flex flex-col justify-between gap-4 p-4">
          {/* Title */}
          <h2 className="text-lg font-semibold dark:text-white text-gray-900 line-clamp-1">
           Name: {product.title}
          </h2>
  
          <p className="text-sm text-gray-600 dark:text-gray-300  line-clamp-1">
        Category name:    {product.category.name}
          </p>
  
 <p className="text-sm text-gray-600 dark:text-gray-300  line-clamp-1">
        Brand name:    {product.brand.name}
          </p>

          {/* Price Section */}
          <div className="flex items-center mt-2">
            {product?.priceAfterDiscount ? (
              <>
                <p className="mr-2 text-lg font-bold text-gray-900 dark:text-gray-100">
                  ${product.priceAfterDiscount}
                </p>
                <p className="mr-2 text-lg font-medium text-gray-500 line-through dark:text-gray-400">
                  ${product.price}
                </p>
                <p className="ml-auto text-sm font-semibold text-green-500">
                  {Math.round(
                    (1 - product.priceAfterDiscount / product.price) * 100
                  )}
                  % off
                </p>
              </>
            ) : (
              <p className="mr-2 text-lg font-bold text-gray-900 dark:text-gray-100">
                ${product.price}
              </p>
            )}
          </div>
  
          
          
        </div>
  </Link>
  <div className="mt-4 flex justify-center">
            <Button  onPress={() =>Addtocart(product._id,setaddload)}
                endContent={addload?<i className='fa-solid fa-spinner fa-spin'></i> :<i className="fa-solid fa-cart-shopping"></i>}
              className="w-2/3 rounded-lg bg-green-500 hover:bg-green-600 mb-5 text-white py-2 font-medium transition-colors duration-300"
            >
             {addload ? "Adding..." : "Add to Cart"}
            </Button>
          </div>
      </div>
    );
}
