import { combineReducers } from "@reduxjs/toolkit";
import cartReducer from './cartReducer'
import modalReducer from './modalReducer'
import favoritesReducer from './favoritesReducer'

const rootreducer = combineReducers({
    cart : cartReducer,
    modal: modalReducer,
    favorites: favoritesReducer,
})
export default rootreducer