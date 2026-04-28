import { configureStore } from "@reduxjs/toolkit";
import rootReducer from './Reducers'

const loadState = () => {
  try {
    const serializedState = localStorage.getItem('cartState');
    if (serializedState === null) {
      return undefined;
    }
    const parsedState = JSON.parse(serializedState);
    
    if (parsedState.cart && Object.keys(parsedState.cart.items).length === 0) {
      return {
        cart: {
          items: {},
          discountCode: null,
          discountPercent: 0,
        }
      };
    }
    
    return parsedState;
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const stateToSave = {
      cart: {
        items: state.cart.items,
        discountCode: state.cart.discountCode,
        discountPercent: state.cart.discountPercent,
      }
    };
    
    const serializedState = JSON.stringify(stateToSave);
    localStorage.setItem('cartState', serializedState);
  } catch (err) {
    console.error('Could not save state', err);
  }
};

const preloadedState = loadState();

const store = configureStore({
  reducer: rootReducer,
  preloadedState,
});

store.subscribe(() => {
  const currentState = store.getState();
  
  if (Object.keys(currentState.cart.items).length === 0) {
    localStorage.removeItem('cartState');
  } else {
    saveState(currentState);
  }
});

export default store