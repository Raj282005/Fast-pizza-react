import { configureStore } from "@reduxjs/toolkit";
import  userReducer from "./features/user/UserSlice";
import  cartReducer  from "./features/cart/cartSlice";
const store=configureStore({
  reducer:{
    cart:cartReducer,
    user:userReducer,

  }
})
export default store