import Card from '../components/Product-Card/Card'
import data from '../../data.json'
import Cart from '../components/Cart/Cart'
import OrderModal from '../components/OrderModal/OrderModal'
import Favorites from '../components/Favorites/Favorites'
import { useSelector } from 'react-redux';
export default function Home() {
  const favoriteItems = useSelector((state) => (state.favorites.items))
  const favoriteCount = Object.keys(favoriteItems).length;
  
  return (
        <main>
        <div className="App-container">
        <div className="products-container">
        <div className="App-header">
          <h2>Desserts</h2>
          {favoriteCount > 0 && (
            <div className="favorites-badge">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="#C73B0F" 
                stroke="none"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <span>{favoriteCount}</span>
            </div>
          )}
          </div>
            <div className="product-list">
            {data.map((product, index)=> (
            <Card
            key= {index} 
            product = {product}/> 
            ))} 
            </div> 
        </div>
        <div className="Cart">
           <Cart/>
           {favoriteCount > 0 && <Favorites />}
         </div>
        </div>

        <OrderModal />
        </main>
  )
}
