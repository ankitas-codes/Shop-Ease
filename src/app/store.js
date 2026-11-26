import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice";
import authReducer from "../features/auth/authSlice";
import filterReducer from "../features/filters/filterSlice";

// Load saved data from localStorage
const loadState = () => {
  try {
    const savedState = localStorage.getItem("shopEaseState");

    if (savedState === null) {
      return undefined;
    }

    return JSON.parse(savedState);
  } catch (error) {
    console.error("Could not load saved state:", error);
    return undefined;
  }
};

// Save Redux state to localStorage
const saveState = (state) => {
  try {
    const stateToSave = {
      cart: state.cart,
      wishlist: state.wishlist,
      filters: state.filters,
    };

    localStorage.setItem(
      "shopEaseState",
      JSON.stringify(stateToSave)
    );
  } catch (error) {
    console.error("Could not save state:", error);
  }
};

// Create Redux Store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    filters: filterReducer,
  },

  preloadedState: loadState(),
});

// Subscribe to Redux Store changes
store.subscribe(() => {
  saveState(store.getState());
});