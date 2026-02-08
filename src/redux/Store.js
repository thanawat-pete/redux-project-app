import {
    configureStore
} from "@reduxjs/toolkit";
import pageReducer from "./pages/pageReducer";
import ProductReducer from "./products/productReducer";
import cartReducer from "./carts/cartReducer";

export const store = configureStore({
    reducer: {
        page: pageReducer,
        products: ProductReducer,
        cart: cartReducer
    },
    devTools: true,
});