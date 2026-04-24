import {useState, useContext} from 'react'
import CartContext from '../CartContext'
import Header from '../Header'
import CartItem from '../CartItem'
import './index.css'

const Cart = () => {
  const {
    cartList,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
    removeAllCartItems,
  } = useContext(CartContext)
  console.log(cartList)

  const removeAll = () => {
    removeAllCartItems()
  }

  return (
    <div>
      <Header />
      {cartList.length >= 1 ? (
        <div>
          <button type="button" className="remove-all" onClick={removeAll}>
            Remove All
          </button>
          <ul className="carts">
            {cartList.map(each => (
              <CartItem key={each.dishId} details={each} />
            ))}
          </ul>
        </div>
      ) : (
        <div>
          <h1>Cart is Empty</h1>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
            alt="empty cart"
          />
        </div>
      )}
    </div>
  )
}
export default Cart
