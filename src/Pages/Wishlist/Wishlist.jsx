import React from 'react'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import Loading from '../../Components/Loading/Loading'
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@heroui/react';
import { useState } from 'react';
import { getwishlistItems } from '../../Redux/wishlistslice';
import { Deletefromwishlist } from "../../utils/Deletefromwishlist";
import {Addtocart } from "../../utils/Addtocart";
import { FaHeart } from "react-icons/fa";

import Wishlistproduct from './../../Components/Wishlistproduct/Wishlistproduct';

export default function Wishlist() {
  const [liked, setLiked] = useState(true);
  const [addload, setaddload] = useState(false)
const [deletewishlistload, setdeletewishlistload] = useState(false)
  const{ wishlistData,wishlistNumbers, loading}= useSelector((store)=>store.wishlist)
  const dispatch = useDispatch()
  // const token = localStorage.getItem("token");

useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) dispatch(getwishlistItems());
}, [dispatch]);


console.log(wishlistData)

 const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); 

    return () => clearTimeout(timer);
  }, [loading]);

  if (isLoading) return <Loading />;

 if (loading && !wishlistData) {
  return <Loading />;
}


if(wishlistNumbers===0){
  return <div className='flex justify-center items-center  text-2xl font-bold'>Your Wishlist is Empty</div>
}


  return (
   <>
   
   <div className='grid grid-cols-1 xsm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-14'>
   
     

{
    wishlistData?.map(product=>(

<Wishlistproduct key={product._id} product={product}  />
    ))
  }



    
       </div>
   
   
   
   </>
  )
}
