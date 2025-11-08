import React from 'react'
import { useContext } from 'react'
import { Authcontext } from '../../Context/Authcontext'
import { useQuery } from '@tanstack/react-query'
import Loading from './../../Components/Loading/Loading';
import axios from 'axios'
import OrderHistory from './../../Components/OrderHistory/OrderHistory';
export default function Orders() {
  const{userId }= useContext(Authcontext)
  function getOrders() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`)
  }


 const {data,isLoading}= useQuery({
    queryKey: ['orders'],
    queryFn:getOrders ,
   select: (data) => data.data,
    gcTime:6000,
    retry: 3,
    retryDelay: 500,
  })
  if(isLoading){
    return <Loading/>
  }
  console.log(data);
  return (
<>
<div className='my-7'>

{
  data?.map((order)=>(
    <OrderHistory order={order}/>
    
  ))
}

</div>

</>
  )
}
