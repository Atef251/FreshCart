import { createAsyncThunk } from "@reduxjs/toolkit";

import { createSlice } from "@reduxjs/toolkit";

import axios from "axios";


export const getCartItems = createAsyncThunk("cart/getCartItems", async () => {
    
  const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
    headers: { token: localStorage.getItem("token") },
  });
 
  return data; 
});

export const cartslice= createSlice(
 {
     name:"cart",
    initialState:{
        cartData:[],
        cartNumbers:0,
        cartId:null,
        loading:false,
        error:null,
          },
        reducers: {
    resetCart: (state) => {
      state.cartData = [];
      state.cartNumbers = 0;
      state.cartId = null;
    },
  },
   extraReducers: (builder) => {
    builder
      .addCase(getCartItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCartItems.fulfilled, (state, action) => {
        state.cartData = action.payload?.data ; // خزن بس الداتا الداخلية
  state.cartNumbers = action.payload?.numOfCartItems;
   state.cartId = action.payload?.cartId ;
        state.loading = false;
        
      })
      .addCase(getCartItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        // console.error("خطأ أثناء جلب بيانات السلة:", action.error.message);
      });
  },
 
 }
) 
export const { resetCart } = cartslice.actions;
  export const cartReducer = cartslice.reducer