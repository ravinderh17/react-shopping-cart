import './Favorites.css'
import { useDispatch, useSelector } from "react-redux"
import { removeFromFavorites } from "../../redux/Action/favoritesActions"
import { addtoCart } from "../../redux/Action/cartActions"
import data from '../../../data.json'
import ReusableButton from '../ReusableButton/ReusableButton'

export default function Favorites() {
    const dispatch = useDispatch();
    const favoriteItems = useSelector((state) => (state.favorites.items))
    const cartItems = useSelector((state) => (state.cart.items))
    
    const priceMap = data.reduce((acc, item) => {
        acc[item.name] = item.price;
        return acc;
    }, {});
    
    const productMap = data.reduce((acc, item) => {
        acc[item.name] = item;
        return acc;
    }, {});
    
    const favoriteNames = Object.keys(favoriteItems);
    
    const handleRemoveFromFavorites = (productName) => {
        dispatch(removeFromFavorites(productName));
    };
    
    const handleAddToCart = (productName) => {
        dispatch(addtoCart(productName));
    };
    
    const handleMoveAllToCart = () => {
        favoriteNames.forEach((productName) => {
            if (!cartItems[productName]) {
                dispatch(addtoCart(productName));
            }
        });
    };
    
    const totalPrice = favoriteNames.reduce((total, name) => {
        return total + (priceMap[name] || 0);
    }, 0).toFixed(2);
    
    return (
        <div className="favorites-main-container">
            <div className="favorites-header">
                <h2 style={{color: `hsl(14, 86%, 42%)`}}>
                    {`Saved for Later (${favoriteNames.length})`}
                </h2>
            </div>
            
            {favoriteNames.length > 0 && (
                <>
                    <div className="favorites-body">
                        {favoriteNames.map((productName) => {
                            const product = productMap[productName];
                            const isInCart = !!cartItems[productName];
                            
                            return (
                                <div key={productName} className="favorites-item">
                                    <div className="favorites-item-detail">
                                        <div className="favorites-item-name">{productName}</div>
                                        <div className="favorites-item-price">
                                            {`$ ${priceMap[productName]?.toFixed(2) || '0.00'}`}
                                        </div>
                                    </div>
                                    <div className="favorites-item-actions">
                                        {!isInCart ? (
                                            <button 
                                                className="add-to-cart-from-favorites"
                                                onClick={() => handleAddToCart(productName)}
                                            >
                                                <svg 
                                                    xmlns="http://www.w3.org/2000/svg" 
                                                    width="16" 
                                                    height="16" 
                                                    viewBox="0 0 24 24" 
                                                    fill="none" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2" 
                                                    strokeLinecap="round" 
                                                    strokeLinejoin="round"
                                                >
                                                    <circle cx="9" cy="21" r="1"></circle>
                                                    <circle cx="20" cy="21" r="1"></circle>
                                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                                </svg>
                                                Add to Cart
                                            </button>
                                        ) : (
                                            <span className="in-cart-badge">In Cart</span>
                                        )}
                                        <button 
                                            className="remove-from-favorites"
                                            onClick={() => handleRemoveFromFavorites(productName)}
                                            aria-label={`Remove ${productName} from favorites`}
                                        >
                                            <svg 
                                                xmlns="http://www.w3.org/2000/svg" 
                                                width="12" 
                                                height="12" 
                                                fill="none" 
                                                viewBox="0 0 10 10"
                                            >
                                                <path 
                                                    fill="currentColor" 
                                                    d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    
                    <div className="favorites-footer">
                        <div className="favorites-total">
                            <span className="favorites-total-label">Total:</span>
                            <span className="favorites-total-value">{`$ ${totalPrice}`}</span>
                        </div>
                        <ReusableButton
                            label="Move All to Cart"
                            className="move-all-to-cart-button"
                            onClick={handleMoveAllToCart}
                        />
                    </div>
                </>
            )}
        </div>
    );
}
