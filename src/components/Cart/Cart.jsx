import './Cart.css'
import { useDispatch, useSelector } from "react-redux";
import { ReactSVG } from "react-svg"
import { useState, useEffect } from "react"
import data from '../../../data.json'
import ReusableButton from '../ReusableButton/ReusableButton'
import CartProduct from '../CartProducts/CartProduct'
import { showModal } from '../../redux/Action/modalActions';
import { applyDiscountCode, removeDiscountCode } from '../../redux/Action/cartActions';

export default function Cart() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => (state.cart.items))
  const discountCode = useSelector((state) => (state.cart.discountCode))
  const discountPercent = useSelector((state) => (state.cart.discountPercent))
  
  const [discountInput, setDiscountInput] = useState('')
  const [discountError, setDiscountError] = useState('')
  
  const priceMap = data.reduce((acc, item) => {
    acc[item.name] = item.price;
    return acc;
  }, {});

  const totalQuantity = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0);
  
  const subtotal = Object.entries(cartItems).reduce((total, [itemName, quantity]) => {
    const itemPrice = priceMap[itemName] || 0;
    return total + (itemPrice * quantity);
}, 0);

  const discountAmount = discountPercent > 0 ? subtotal * (discountPercent / 100) : 0;
  const totalPrice = (subtotal - discountAmount).toFixed(2);
  
  useEffect(() => {
    setDiscountInput(discountCode || '')
    setDiscountError('')
  }, [discountCode])
  
  const handleApplyDiscount = () => {
    const code = discountInput.trim().toUpperCase()
    if (code === '') {
      dispatch(removeDiscountCode())
      setDiscountError('')
      return
    }
    if (code === 'SAVE10') {
      dispatch(applyDiscountCode(code))
      setDiscountError('')
    } else {
      setDiscountError('无效的优惠码')
    }
  }
  
  const handleRemoveDiscount = () => {
    dispatch(removeDiscountCode())
    setDiscountInput('')
    setDiscountError('')
  }
  
const handleModalView = (priceMap, cartItems, subtotal, discountAmount, totalPrice, discountCode, discountPercent) => {
  console.log('Modal is being triggered:', { priceMap, cartItems, subtotal, discountAmount, totalPrice, discountCode, discountPercent })
  dispatch(showModal({ 
    priceMap, 
    cartItems, 
    subtotal,
    discountAmount,
    totalPrice,
    discountCode,
    discountPercent 
  }));
};

  return (
    <div className="cart-main-container">
        <div className="cart-header">
            <h2 style={{color: `hsl(14, 86%, 42%)`}}>{`Your Cart
                (${totalQuantity})`}
            </h2>
        </div>
        {totalQuantity > 0 ?
             <>
                <div className="cart-body">
                    <CartProduct 
                      priceMap={priceMap} 
                      cartItems={cartItems} 
                      totalPrice={totalPrice}
                      subtotal={subtotal}
                      discountAmount={discountAmount}
                      discountPercent={discountPercent}
                    />        
                 </div>    
                
                <div className="discount-section">
                  <div className="discount-input-container">
                    <input
                      type="text"
                      className="discount-input"
                      placeholder="输入优惠码 (如: SAVE10)"
                      value={discountInput}
                      onChange={(e) => setDiscountInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleApplyDiscount()}
                      disabled={discountCode !== null}
                    />
                    {!discountCode ? (
                      <ReusableButton
                        label="应用"
                        className="apply-discount-button"
                        onClick={handleApplyDiscount}
                      />
                    ) : (
                      <ReusableButton
                        label="移除"
                        className="remove-discount-button"
                        onClick={handleRemoveDiscount}
                      />
                    )}
                  </div>
                  {discountError && <p className="discount-error">{discountError}</p>}
                  {discountCode && (
                    <p className="discount-success">优惠码 {discountCode} 已应用 - {discountPercent}% 折扣</p>
                  )}
                </div>
                
                <div className="delivery-slogan">
                      <ReactSVG
                      src={`/assets/images/icon-carbon-neutral.svg`} beforeInjection={(svg) => {
                        svg.setAttribute('role', 'img');
                        svg.setAttribute('aria-label', "icon-carbon-neutral-icon");
                    }}/>
                      <p className="delivery-description">
                      This is a <span>carbon-neutral</span> delivery
                      </p>
                    </div>
                <div className="cart-footer">
                <ReusableButton
                label="Confirm Order" className="confirm-order-button" 
                onClick={()=>
                  handleModalView(priceMap, cartItems, subtotal, discountAmount, totalPrice, discountCode, discountPercent)}
                />
                </div>
            </>: 

        <div className="empty-cart-display">
          <ReactSVG 
          src={`/assets/images/illustration-empty-cart.svg`}
          beforeInjection={(svg) => {
            svg.setAttribute('role', 'img');
            svg.setAttribute('aria-label', "illustration-empty-cart");
        }}
          />
            <p className="empty-cart-msg">Your added items would appear here</p>      
        </div>
        }
    </div> 
  )
}
