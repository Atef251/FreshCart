import React from 'react'
import Login from '../Pages/Login/Login'
import { useContext } from 'react'
import { Authcontext } from '../Context/Authcontext'
import { Navigate } from 'react-router-dom';

export default function Protectrouterrevers({children}) {
     const{islogedin}= useContext(Authcontext)
    
  return (
    <>
    {
    !islogedin? children :<Navigate to="/home"/>
    }
    </>
  )
}