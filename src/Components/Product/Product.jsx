import React, { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { Button } from "@heroui/react";
import { Link } from "react-router-dom";
// import axios from "axios";
import {Addtocart } from "../../utils/Addtocart";
import { Addtowishlist } from "../../utils/Addtowishlist";
import { Deletefromwishlist } from "../../utils/Deletefromwishlist";
import { useDispatch, useSelector } from 'react-redux';
export default function Product({ product }) {
  const [liked, setLiked] = useState(false);
const [addload, setaddload] = useState(false)
const [addwishlistload, setaddwishlistload] = useState(false)
const [deletewishlistload, setdeletewishlistload] = useState(false)


 const dispatch = useDispatch();
  const { wishlistData } = useSelector((store) => store.wishlist);

  // ✅ عند أول تحميل أو لما الـ wishlistData تتغير
  useEffect(() => {
    if (wishlistData && wishlistData.length > 0) {
      const isLiked = wishlistData.some((item) => item._id === product._id);
      setLiked(isLiked);
    } else {
      setLiked(false);
    }
  }, [wishlistData, product._id]);



const handleWishlist = async () => {
    if (liked) {
      await Deletefromwishlist(product._id,setdeletewishlistload);
      setLiked(false);
    } else {
      await Addtowishlist(product._id, setaddwishlistload);
      setLiked(true);
    }
  };


  return (
    <div className="relative mx-auto mt-11 w-80 overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-md transition-all duration-300  mb-5">
      {/* Wishlist Icon */}
      <button
        onClick={handleWishlist}
        disabled={addwishlistload || deletewishlistload}
        className={`absolute top-3 right-3 z-10 rounded-full p-2 shadow-md transition-all duration-300 
          ${
            liked
              ? "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400"
              : "bg-white/80 dark:bg-slate-700/80 text-gray-600 dark:text-gray-200 hover:text-red-500"
          } 
          ${addwishlistload || deletewishlistload ? "opacity-70 cursor-not-allowed" : ""}
        `}
        title="Add to Wishlist"
      >
        {addwishlistload || deletewishlistload ? (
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
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300  line-clamp-1">
          {product.description}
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
