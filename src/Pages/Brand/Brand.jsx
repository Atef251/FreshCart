import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";
import Loading from "../../Components/Loading/Loading";
import Slider from "react-slick";

import Product from './../../Components/Product/Product';

export default function Brand() {

const [brandProduct, setbrandProduct] = useState(null);
const [brandProductload, setbrandProductload] = useState(false);
  // ✅ Get all categories
  function getAllbrand() {
    return axios.get("https://ecommerce.routemisr.com/api/v1/brands");
  }


  async function getbrandProduct(brandId) {
    setbrandProductload(true)
    const { data } = await axios.get(
      `https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`
    );
    setbrandProduct(data);
    setbrandProductload(false)
  }
  // console.log(brandProduct)

 const { data: brandData, isLoading: brandLoad } = useQuery({
    queryKey: ["brand"],
    queryFn: getAllbrand,
    select: (data) => data.data.data,
    staleTime: 30000,
    gcTime: Infinity,
    retry: 3,
    retryDelay: 1000,
  });
  if (brandLoad) {
      return <Loading />;
    }
    // console.log(brandData)
  
    const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 3,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    appendDots: (dots) => (
      <div style={{ bottom: "-25px" }}>
        <ul style={{ margin: "0px" }}>{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div className="w-3 h-3 bg-gray-300 rounded-full hover:bg-green-500 transition-colors duration-300"></div>
    ),
    responsive: [
      {
        breakpoint: 1280, 
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 1024, 
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768, 
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 640, 
        settings: {
              dots: false,
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
    
    <h1 className="text-3xl font-bold text-center mb-8 dark:text-white">
        Shop By Brand
      </h1>

      
      <Slider className="my-16" {...settings}>
        {brandData?.map((item) => (
          <div key={item._id} className="px-3">
            <div
              onClick={() => getbrandProduct(item._id)}
              className="relative group overflow-hidden rounded-xl shadow-md cursor-pointer bg-white dark:bg-slate-800 transition-transform duration-500 hover:scale-101"
            >
              
              <div className="h-80 w-full  overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain  scale-100 "
                />
              </div>

             
             
            </div>
          </div>
        ))}
      </Slider>
    
    {brandProductload?  <div className="flex justify-center items-center mb-3">
            <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-gray-900"></div>
          </div> : brandProduct?.results===0?<h1 className="text-3xl font-bold text-center mb-6">There is no product in this brand right now</h1> :  (
            <div className="grid grid-cols-1 xsm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-14 gap-8 my-7">
              {brandProduct?.data?.map((product) => (
                <Product key={product._id} product={product} />
              ))}
            </div>
          )}
    
    </>
  )
}
