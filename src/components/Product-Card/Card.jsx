import PropTypes from 'prop-types'; 
import './Card.css'
import { addtoCart } from '../../redux/Action/cartActions';
import { addToFavorites, removeFromFavorites } from '../../redux/Action/favoritesActions';
import { useDispatch, useSelector } from 'react-redux';
import AddtoCartButton from '../ReusableButton/ReusableButton';
import Counter from '../Counter/Counter'
export default function Card({product}) {

    const dispatch = useDispatch()
    const cartItems = useSelector((state) => (state.cart.items))
    const favoriteItems = useSelector((state) => (state.favorites.items))
    const {image, name, price} = product
    const uniqueId = `clip-${Math.random().toString(36).substring(2, 9)}`;
    const isFavorite = !!favoriteItems[name];
    
    const handleAddToCart = () => {
      dispatch(addtoCart(name))
    }
    
    const handleToggleFavorite = () => {
      if (isFavorite) {
        dispatch(removeFromFavorites(name));
      } else {
        dispatch(addToFavorites(name));
      }
    }

  return (
    <div className="card">
        <div className="productCard-head">
          <button 
            className={`favorite-button ${isFavorite ? 'favorited' : ''}`}
            onClick={handleToggleFavorite}
            aria-label={isFavorite ? '取消收藏' : '添加收藏'}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill={isFavorite ? "#C73B0F" : "none"} 
              stroke={isFavorite ? "#C73B0F" : "currentColor"} 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <picture>
                <source media="(min-width: 1024px)" srcSet={image.desktop} />
                <source media="(min-width: 768px)" srcSet={image.tablet} />
                <source media="(min-width: 375px)" srcSet={image.mobile} />
                <img src={image.thumbnail} alt={name} className="product-image" />
          </picture>
                     {cartItems[name] ?
                    <Counter productName={name}/> :
                    <div className="AddtoCard-btn-container">
          <AddtoCartButton className="card-button"
              label="Add to Cart"
              showLabel = {true}
              child={<svg aria-label="add-to-cart-icon" xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none" viewBox="0 0 21 20"><g fill="#C73B0F" ><path d="M6.583 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM15.334 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM3.446 1.752a.625.625 0 0 0-.613-.502h-2.5V2.5h1.988l2.4 11.998a.625.625 0 0 0 .612.502h11.25v-1.25H5.847l-.5-2.5h11.238a.625.625 0 0 0 .61-.49l1.417-6.385h-1.28L16.083 10H5.096l-1.65-8.248Z"/><path d="M11.584 3.75v-2.5h-1.25v2.5h-2.5V5h2.5v2.5h1.25V5h2.5V3.75h-2.5Z"/></g><defs>
                <clipPath id={uniqueId}><path fill="currentColor" d="M.333 0h20v20h-20z"/></clipPath>
                </defs></svg>}
              onClick={handleAddToCart}>
                Add to Cart
          </AddtoCartButton> 
          </div>
          } 
          </div>

        <div className="productCard-body">
              <h4 className="card-title">{name}</h4>
              <div className="price">
                <p className="card-price">{`$ ${price}`}</p>
              </div>   
        </div>
    </div>
  )
}

// PropTypes validation
Card.propTypes = {
  product: PropTypes.shape({
    image: PropTypes.shape({
      desktop: PropTypes.string.isRequired,
      tablet: PropTypes.string.isRequired,
      mobile: PropTypes.string.isRequired,
      thumbnail: PropTypes.string.isRequired,
    }).isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
};

