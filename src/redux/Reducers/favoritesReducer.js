import { 
    ADD_TO_FAVORITES, 
    REMOVE_FROM_FAVORITES, 
    CLEAR_FAVORITES 
} from '../Action/favoritesActions';

const getInitialFavorites = () => {
    try {
        const saved = localStorage.getItem('shopping-cart-favorites');
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.error('Error reading favorites from localStorage:', e);
    }
    return {};
};

const initialState = {
    items: getInitialFavorites(),
};

const favoritesReducer = (state = initialState, action) => {
    let newState;
    
    switch (action.type) {
        case ADD_TO_FAVORITES: {
            newState = {
                ...state,
                items: {
                    ...state.items,
                    [action.payload]: true,
                },
            };
            break;
        }
        case REMOVE_FROM_FAVORITES: {
            const { [action.payload]: _, ...restItems } = state.items;
            newState = {
                ...state,
                items: restItems,
            };
            break;
        }
        case CLEAR_FAVORITES: {
            newState = {
                ...state,
                items: {},
            };
            break;
        }
        default:
            return state;
    }
    
    try {
        localStorage.setItem('shopping-cart-favorites', JSON.stringify(newState.items));
    } catch (e) {
        console.error('Error saving favorites to localStorage:', e);
    }
    
    return newState;
};

export default favoritesReducer;
