import { useQuery } from '@tanstack/react-query'
import React from 'react'
import axios from 'axios'
import Loading from '../../Components/Loading/Loading'
import Product from '../../Components/Product/Product'
import { useState } from 'react'



export default function Home() { 

const [butttonvisiable, setbutttonvisiable] = useState(true)
function getproducts(){
  return axios.get("https://ecommerce.routemisr.com/api/v1/products").then(res=>res.data)

}
function getproducts2(){
  return axios.get("https://ecommerce.routemisr.com/api/v1/products?page=2").then(res=>res.data)

}

 const{data:productdata , isLoading:productload}= useQuery({
    queryKey:["product"],
    queryFn:getproducts,
    select: (data) => data.data,
    staleTime:30000,
    gcTime:Infinity,
    retry:3,
    retryDelay:1000
  })
  const{data:productdata2 , isLoading:productload2 ,isFetching,refetch}= useQuery({
    queryKey:["product2"],
    queryFn:getproducts2,
    select: (data) => data.data,
    staleTime:20000,
    enabled:false,
    gcTime:50000,
    retry:2,
    retryDelay:500
  })
  console.log(productdata)
  if(productload){
   return <Loading/>
  }
  async function handleclick(){
  await  refetch()
  setbutttonvisiable(false)
  }
  return (
<>
<div className='grid grid-cols-1 xsm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-14'>

  {
    productdata?.map(product=>(
      <Product product={product}/>
    ))
  }
{butttonvisiable && (
  <div className="w-full flex justify-center my-8 col-span-full">
    <button
      onClick={handleclick}
      disabled={productload2}
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium shadow-md transition-all duration-300"
    >
      {productload2 ? "Loading..." : "More Products"}
    </button>
  </div>
)}

   {
     productdata2?.map(product=>(
       <Product product={product}/>
      ))
    }
 
    </div>
</>
  )
}
