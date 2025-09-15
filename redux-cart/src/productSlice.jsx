import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'


 export const fetchProducts =createAsyncThunk("products/fetchProducts",async()=>{
    const response =  await axios.get("https://fakestoreapi.in/api/products")
    return response.data;

})



const productSlice=createSlice({
    name:"products",
    initialState:{
        iteams:[{
            id:1
        }],
        loading:false,
        error:null,
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(fetchProducts.pending,(state)=>{
        state.loading=true;
     })
     .addCase(fetchProducts.fulfilled,(state,action)=>{
        state.loading=false;
        state.iteam=action.payload;
     })
     .addCase(fetchProducts.rejected,(state,action)=>{
        state.loading=false;
        state.iteam=action.error.message;

     })

    }
})


export default productSlice.reducer;