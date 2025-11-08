import React, { use } from 'react'
import { useParams } from 'react-router-dom';
import { useEffect,useState } from 'react';
import axios from 'axios';
import { Button } from "@heroui/react";
import Slider from "react-slick";
import Loading from '../../Components/Loading/Loading';
import RelatedProduct from '../../Components/RelatedProduct/RelatedProduct';
import {Addtocart } from "../../utils/Addtocart";
import { Addtowishlist } from "../../utils/Addtowishlist";
import { Deletefromwishlist } from "../../utils/Deletefromwishlist";
import { useDispatch, useSelector } from 'react-redux';
export default function ProductDetails() {
    let {id} =useParams()
    const [addload, setaddload] = useState(false)
    const [detailsload, setdetailsload] = useState(false)
    const [details, setdetails] = useState(null)
    const [relatedproducts, setrelatedproducts] = useState(null)
    const [liked, setLiked] = useState(false);
    const [addwishlistload, setaddwishlistload] = useState(false)
    const [deletewishlistload, setdeletewishlistload] = useState(false)
    

const dispatch = useDispatch();
  const { wishlistData } = useSelector((store) => store.wishlist);

  // ✅ عند أول تحميل أو لما الـ wishlistData تتغير
  useEffect(() => {
    if (wishlistData && wishlistData.length > 0) {
      const isLiked = wishlistData.some((item) => item._id === details?._id);
      setLiked(isLiked);
    } else {
      setLiked(false);
    }
  }, [wishlistData, details?._id]);





    const handleWishlist = async () => {
        if (liked) {
          await Deletefromwishlist(details._id,setdeletewishlistload);
          setLiked(false);
        } else {
          await Addtowishlist(details._id, setaddwishlistload);
          setLiked(true);
        }
      };
    useEffect(() => {
        getproduct()
    },[id])
 async  function getproduct(){
        setdetailsload(true)
        const{data}=await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
        console.log(data.data)
        setdetails(data.data)
        getRelatedproducts(data.data.category._id)
        setdetailsload(false)
    }

async  function getRelatedproducts(categoryid){
        const{data}=await axios.get(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${categoryid}`)
       setrelatedproducts(data.data)
       console.log(data.data)
    }

    if(detailsload){
        return <Loading/>
    }
    var settings = {
  dots: true,                 
  infinite: true,             
  speed: 600,              
  autoplay: true,             
  autoplaySpeed: 3000,        
  arrows: false,              
  slidesToShow: 1,            
  slidesToScroll: 1,          
  cssEase: "ease-in-out",     
  pauseOnHover: true,         
  appendDots: dots => (
    <div style={{ bottom: '-25px' }}>
      <ul style={{ margin: '0px' }}> {dots} </ul>
    </div>
  ),
  customPaging: i => (
    <div className="w-3 h-3 bg-gray-300 rounded-full hover:bg-green-500 transition-colors duration-300"></div>
  ),
};

    return (
   <>
 <div className="max-w-4xl mx-auto my-6 rounded-lg overflow-hidden">
  <div className="flex flex-col gap-12 items-center md:flex-row">
    {/* Product Image */}
    <div className="md:w-1/3 w-1/2 p-4 mb-5 relative group">
      
   <Slider {...settings}>
  {details?.images?.map((img, index) => (
    <div key={index}>
      <img
        src={img}
        alt={details?.title}
        className="w-full h-96 object-contain rounded-lg"
      />
    </div>
  ))}
</Slider>

      {/* Favorite (Heart) Button */}
      <button
        onClick={handleWishlist}
        disabled={addwishlistload || deletewishlistload}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full shadow-md transition-all duration-300
          ${
            liked
              ? "bg-red-100 text-red-500 hover:bg-red-200"
              : "bg-white/80 dark:bg-slate-700/80 text-gray-600 dark:text-gray-200 hover:text-red-500"
          }
          ${addwishlistload || deletewishlistload ? "opacity-70 cursor-not-allowed" : ""}
        `}
        title={liked ? "Remove from Wishlist" : "Add to Wishlist"}
      >
        {addwishlistload || deletewishlistload ? (
          <i className="fa-solid fa-spinner fa-spin text-gray-600 dark:text-gray-300"></i>
        ) : (
          <svg
            className={`w-6 h-6 ${liked ? "fill-red-500" : "fill-none"}`}
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            ></path>
          </svg>
        )}
      </button>
    </div>

    {/* Product Details */}
    <div className="md:w-2/3 p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-2 dark:text-gray-100">{details?.title}</h1>
      <h2 className="text-lg font-bold text-gray-800 mb-2 dark:text-gray-100">Category:{details?.category.name}</h2>
      <h2 className="text-lg font-bold text-gray-800 mb-2 dark:text-gray-100">Brand:{details?.brand.name}</h2>
      <p className="text-md text-gray-600 dark:text-gray-100 mb-4">
      {details?.description}
      </p>

      <div className="flex items-center mb-4">
        <span className="bg-green-500 text-white text-sm font-semibold px-2.5 py-0.5 dark:text-gray-100 rounded">{details?.ratingsAverage} ★</span>
        <span className="text-sm text-gray-500 dark:text-gray-100 ml-2">{details?.ratingsQuantity} reviews</span>
      </div>

      
       <div className="flex items-center mt-2">
          {details?.priceAfterDiscount ? (
            <>
              <p className="mr-2 text-lg font-bold text-gray-900 dark:text-gray-100">
                ${details?.priceAfterDiscount}
              </p>
              <p className="mr-2 text-lg font-medium text-gray-500 line-through dark:text-gray-400">
                ${details?.price}
              </p>
              <p className="ml-auto text-sm font-semibold text-green-500">
                {Math.round(
                  (1 - details?.priceAfterDiscount / details?.price) * 100
                )}
                % off
              </p>
            </>
          ) : (
            <p className="mr-2 text-lg font-bold text-gray-900 dark:text-gray-100">
              ${details?.price}
            </p>
          )}
        </div>


      <p className="text-green-600 text-sm font-semibold mb-4">Free Delivery</p>

      {/* Add to Cart Button */}
      <div className="flex justify-center">
        


 <Button
    
       onPress={() =>Addtocart(details._id,setaddload)}
      disabled={addload}
      endContent={addload?<i className='fa-solid fa-spinner fa-spin'></i> :<i className="fa-solid fa-cart-shopping"></i>}
      className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-300"
    >
      {addload ? "Adding..." : "Add to Cart"}
    </Button>


      </div>
    </div>
  </div>
</div>

   <RelatedProduct relatedproducts={relatedproducts}/>


  
   </>
  )
}
