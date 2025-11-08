import React from 'react'
import Navbar from './../../Components/Navbar/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from './../../Components/Footer/Footer';
export default function Layout() {
  return (
 <>
 <div className='flex flex-col min-h-screen justify-between'>
 <Navbar/>
<div className=' container mx-auto'>
   <Outlet/>
</div>
 <Footer/>
 </div>
 
 </>
  )
}
