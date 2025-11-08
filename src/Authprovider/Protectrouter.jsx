import React from 'react'
import Login from '../Pages/Login/Login'
import { useContext } from 'react'
import { Authcontext } from '../Context/Authcontext'

export default function Protectrouter({children}) {
   const{islogedin}= useContext(Authcontext)
  return (
   <>
   {
    islogedin? children : <>
   <h1 className="text-3xl col-span-2 font-bold text-center mb-6">You don't have access to this page yet so,</h1>

    <Login/>
    </>
   }
   
   </>
  )
}
