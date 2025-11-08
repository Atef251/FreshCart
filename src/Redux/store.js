import { configureStore } from "@reduxjs/toolkit";
import { cartReducer } from "./cartslice";
import { wishlistReducer } from "./wishlistslice";





export const store= configureStore({
    reducer:{
        cart: cartReducer,
        wishlist: wishlistReducer,
    }
})