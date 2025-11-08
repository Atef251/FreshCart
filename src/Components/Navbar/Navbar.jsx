import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  // Link,
  Button,
} from "@heroui/react";
import { useContext } from 'react';
import { Authcontext } from '../../Context/Authcontext';
import ThemeSwitch from '../ThemeSwitch/ThemeSwitch';
import { useDispatch, useSelector } from 'react-redux';
// import { store } from './../../Redux/store';
import { getCartItems,resetCart } from './../../Redux/cartslice';
import { resetwishlist } from '../../Redux/wishlistslice';
import { getwishlistItems } from './../../Redux/wishlistslice';

export default function Navbar() {
  const{cartNumbers}= useSelector((store)=>store.cart)
   const{wishlistNumbers}= useSelector((store)=>store.wishlist)
  const dispatch = useDispatch()
  const token = localStorage.getItem("token");
  useEffect(() => {
    dispatch(resetCart());
    dispatch(resetwishlist());
 dispatch(getCartItems());
 dispatch(getwishlistItems());
}, [token,dispatch]);

  
  const{islogedin}= useContext(Authcontext)
   const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const menuItems = [
    "Home",
    "Category",
    "Brand",
 
   
  ];
  
 
  return (
    <HeroNavbar onMenuOpenChange={setIsMenuOpen}>
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        <NavbarBrand>
          <ThemeSwitch/>
          <p className="font-bold text-inherit mx-5">Freshcart</p>
          
        </NavbarBrand>
      </NavbarContent>

{ islogedin   &&   <NavbarContent className="hidden sm:flex gap-4" justify="center">
                  {menuItems.map((item, index) => (
                    
                    <NavbarItem>
          <Link key={`${item}-${index}`} color="foreground" to={item}>
            {item}
          </Link>
        </NavbarItem>
             ))}       

      <NavbarItem>
         <div className="relative">
        <Link to="/cart">
          <i className="fa-solid fa-cart-shopping text-2xl hover:text-green-400 transition-colors"></i>
        </Link>

        {/* الـ badge اللي فيها عدد المنتجات */}
        {cartNumbers > 0 && (
          <span
            className="absolute -top-2 -right-3 bg-green-600 text-white text-xs font-semibold
             w-5 h-5 flex items-center justify-center rounded-full shadow-lg animate-bounce"
          >
            {cartNumbers}
          </span>
        )}
      </div>
        </NavbarItem>



 <NavbarItem>
         <div className="relative">
        <Link to="/wishlist">
          <i className="fa-solid fa-heart text-2xl hover:text-red-400 transition-colors"></i>
        </Link>

        {/* الـ badge اللي فيها عدد المنتجات */}
        {wishlistNumbers > 0 && (
          <span
            className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-semibold
             w-5 h-5 flex items-center justify-center rounded-full shadow-lg animate-bounce"
          >
            {wishlistNumbers}
          </span>
        )}
      </div>
        </NavbarItem>

        
      </NavbarContent>
  }


      <NavbarContent justify="end">
{islogedin? <h1 className="font-bold text-inherit">
  <Link
    to="/UserInfo"
    className="w-10 h-10 flex items-center justify-center rounded-full shadow-md bg-blue-600 text-white 
               hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 
               transition-all duration-300 cursor-pointer text-lg"
  >
    {localStorage.getItem("name")?.slice(0, 1).toUpperCase()}
  </Link>
</h1>:
<>
        <NavbarItem >
          <Link to="login">Login</Link>
        </NavbarItem>
        <NavbarItem>
          <Button as={Link} color="primary" to="Register" variant="flat">
            Sign Up
          </Button>
        </NavbarItem>
</>
}
      </NavbarContent>


      { islogedin && <NavbarMenu>
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              className="w-full"
              color={
                index === 2 ? "primary" : index === menuItems.length - 1 ? "danger" : "foreground"
              }
              to={item}
              size="lg"
              >
              {item}
            </Link>
          </NavbarMenuItem>
        ))}

 <NavbarItem>
         <div className="relative my-4">
        <Link to="/cart">
          <i className="fa-solid fa-cart-shopping text-2xl hover:text-green-400 transition-colors"></i>
        </Link>

        {/* الـ badge اللي فيها عدد المنتجات */}
        {cartNumbers > 0 && (
          <span
            className="absolute -top-4 -left-3 bg-green-600 text-white text-xs font-semibold
             w-5 h-5 flex items-center justify-center rounded-full shadow-lg animate-bounce"
          >
            {cartNumbers}
          </span>
        )}
      </div>
        </NavbarItem>


 <NavbarItem>
         <div className="relative">
        <Link to="/wishlist">
          <i className="fa-solid fa-heart text-2xl hover:text-red-400 transition-colors"></i>
        </Link>

        {/* الـ badge اللي فيها عدد المنتجات */}
        {wishlistNumbers > 0 && (
          <span
            className="absolute -top-2 -left-3 bg-red-600 text-white text-xs font-semibold
             w-5 h-5 flex items-center justify-center rounded-full shadow-lg animate-bounce"
          >
            {wishlistNumbers}
          </span>
        )}
      </div>
        </NavbarItem>


      </NavbarMenu>
      }
    </HeroNavbar>
  )
}
