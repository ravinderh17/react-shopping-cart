export const ADD_TO_FAVORITES = 'ADD_TO_FAVORITES';
export const REMOVE_FROM_FAVORITES = 'REMOVE_FROM_FAVORITES';
export const CLEAR_FAVORITES = 'CLEAR_FAVORITES';
export const MOVE_ALL_TO_CART = 'MOVE_ALL_TO_CART';

export const addToFavorites = (itemName) => ({
    type: ADD_TO_FAVORITES,
    payload: itemName,
});

export const removeFromFavorites = (itemName) => ({
    type: REMOVE_FROM_FAVORITES,
    payload: itemName,
});

export const clearFavorites = () => ({
    type: CLEAR_FAVORITES,
});

export const moveAllToCart = () => ({
    type: MOVE_ALL_TO_CART,
});
