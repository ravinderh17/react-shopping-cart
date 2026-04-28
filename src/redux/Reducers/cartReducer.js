import { ADD_TO_CART, REMOVE_FROM_CART, CLEAR_CART, DECREMENT_ITEM, APPLY_DISCOUNT_CODE, REMOVE_DISCOUNT_CODE } from '../Action/cartActions';

const initialState = {
    items: {},
    discountCode: null,
    discountPercent: 0,
}

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART: {
            const currentQuantity = state.items[action.payload] || 0
            return {
                ...state,
                items: {
                    ...state.items,
                    [action.payload]: currentQuantity + 1
                }
            }
        }
        case DECREMENT_ITEM: {
            const itemName = action.payload;
            const currentQuantity = state.items[itemName] || 0
            if (currentQuantity > 0) {
                const newQuantity = currentQuantity - 1;

                const updatedItems = { ...state.items };

                if (newQuantity > 0) {
                    updatedItems[itemName] = newQuantity;
                } else {
                    delete updatedItems[itemName];
                }

                const isCartEmpty = Object.keys(updatedItems).length === 0;

                return {
                    ...state,
                    items: updatedItems,
                    discountCode: isCartEmpty ? null : state.discountCode,
                    discountPercent: isCartEmpty ? 0 : state.discountPercent,
                };
            }

            return state;
        }
        case REMOVE_FROM_CART: {
            // eslint-disable-next-line no-unused-vars
            const { [action.payload]: _, ...restItems } = state.items;
            const isCartEmpty = Object.keys(restItems).length === 0;
            return {
                ...state,
                items: restItems,
                discountCode: isCartEmpty ? null : state.discountCode,
                discountPercent: isCartEmpty ? 0 : state.discountPercent,
            };
        }


        case CLEAR_CART:
            return {
                ...state,
                items: {},
                discountCode: null,
                discountPercent: 0,
            };

        case APPLY_DISCOUNT_CODE: {
            const code = action.payload.toUpperCase();
            if (code === 'SAVE10') {
                return {
                    ...state,
                    discountCode: code,
                    discountPercent: 10,
                };
            }
            return state;
        }

        case REMOVE_DISCOUNT_CODE:
            return {
                ...state,
                discountCode: null,
                discountPercent: 0,
            };

        default:
            return state;
    }
}
export default cartReducer;