import {HeroUIProvider} from "@heroui/react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import Layout from './Layouts/Layout/Layout';
import Login from './Pages/Login/Login';
import Home from './Pages/Home/Home';
import Register from './Pages/Register/Register';
import Brand from './Pages/Brand/Brand';
import Protectrouter from './Authprovider/Protectrouter';
import AuthcontextProvider from "./Context/Authcontext";
import Protectrouterrevers from './Authprovider/Protectrouterrevers';
import ForgetPassword from './Pages/ForgetPassword/ForgetPassword';
import UserInfo from './Pages/UserInfo/UserInfo';
import Profile from './Pages/Profile/Profile';
import Password from './Pages/Password/Password';
import { ToastContainer} from 'react-toastify';
import { ThemeProvider } from "./Context/ThemeContext";
import { QueryClient,QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import Category from './Pages/Category/Category';
import Cart from './Pages/Cart/Cart';
import { Provider } from "react-redux";
import { store } from "./Redux/store";
import Cashpayment from './Pages/Payment/Cashpayment';
import Onlinepayment from './Pages/Payment/Onlinepayment';
import Orders from './Pages/Orders/Orders';
import Wishlist from './Pages/Wishlist/Wishlist';
import NotFound from "./Pages/NotFound/NotFound";
import { HashRouter } from "react-router-dom";
import FreshCart from './Pages/FreshCart/FreshCart';

const queryClient = new QueryClient()
function App() {





  
  
const router=  createBrowserRouter([
  {path:"/",element:<Layout/>,children:[
    {index:true,element:<Protectrouterrevers><Login/></Protectrouterrevers>},
    {path:"Login",element:<Navigate to={"/"}/>},
    {path:"Register",element:<Protectrouterrevers><Register/></Protectrouterrevers>},
    {path:"/forgetpassword",element:<Protectrouterrevers><ForgetPassword/></Protectrouterrevers>},
    {path:"Home",element:<Protectrouter><Home/></Protectrouter>},
{path:"Brand",element:<Protectrouter><Brand/></Protectrouter>},
{path:"/UserInfo",element:<Protectrouter><UserInfo/></Protectrouter>},
{path:"/profile",element:<Protectrouter><Profile/></Protectrouter>},
{path:"/password",element:<Protectrouter><Password/></Protectrouter>},
{path:"/product/:id",element:<Protectrouter><ProductDetails/></Protectrouter>},
{path:"/category",element:<Protectrouter><Category/></Protectrouter>},
{path:"/cart",element:<Protectrouter><Cart/></Protectrouter>},
{path:"/cash payment/:id",element:<Protectrouter><Cashpayment/></Protectrouter>},
{path:"/online payment/:id",element:<Protectrouter><Onlinepayment/></Protectrouter>},
{path:"/allorders",element:<Protectrouter><Orders/></Protectrouter>},
{path:"/wishlist",element:<Protectrouter><Wishlist/></Protectrouter>},
{path:"/FreshCart",element:<Protectrouterrevers><FreshCart/></Protectrouterrevers>},
{path:"*",element:<NotFound/>}
  ]},
])


  return (
    <>
    <ThemeProvider>
      <Provider store={store}>
 <QueryClientProvider client={queryClient}>
    <AuthcontextProvider>
     <HeroUIProvider>
      <RouterProvider router={router}></RouterProvider>
      <ReactQueryDevtools/>
      <ToastContainer />
      </HeroUIProvider>
    </AuthcontextProvider>
 </QueryClientProvider>
      </Provider>
    </ThemeProvider>
    </>
  )
}

export default App
