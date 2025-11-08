import { createAsyncThunk } from "@reduxjs/toolkit";

import { createSlice } from "@reduxjs/toolkit";

import axios from "axios";


export const getwishlistItems = createAsyncThunk("wishlist/getwishlistItems", async () => {
    
  const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/wishlist", {
    headers: { token: localStorage.getItem("token") },
  });
 
  return data; 
});

export const wishlistslice= createSlice(
 {
     name:"wishlist",
    initialState:{
        wishlistData:[],
        wishlistNumbers:0,
        loading:false,
        error:null,
          },
        reducers: {
    resetwishlist: (state) => {
      state.wishlistData = [];
      state.wishlistNumbers = 0;
    },
  },
   extraReducers: (builder) => {
    builder
      .addCase(getwishlistItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getwishlistItems.fulfilled, (state, action) => {
        state.wishlistData = action.payload?.data ; // خزن بس الداتا الداخلية
  state.wishlistNumbers = action.payload?.count;
  
        state.loading = false;
        
      })
      .addCase(getwishlistItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        // console.error("خطأ أثناء جلب بيانات السلة:", action.error.message);
      });
  },
 
 }
) 
export const { resetwishlist } = wishlistslice.actions;
  export const wishlistReducer = wishlistslice.reducer