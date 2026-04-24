import {useContext} from 'react'
import CartContext from '../CartContext'

const CartItem = props => {
  const {incrementCartItemQuantity, decrementCartItemQuantity, removeCartItem} =
    useContext(CartContext)
  const {details} = props

  const {dishId, dishImage, dishName, dishPrice, quantity} = details

  return (
    <li>
      <div className="cart-item">
        <img src={dishImage} alt={dishName} />
        <h1>{dishName}</h1>
        <p>{dishPrice * quantity}</p>
        <button
          className="btn"
          type="button"
          onClick={() => decrementCartItemQuantity(dishId)}
        >
          -
        </button>
        <p>{quantity}</p>
        <button
          className="btn"
          type="button"
          onClick={() => incrementCartItemQuantity(dishId)}
        >
          +
        </button>
        <button
          className="remove-btn"
          type="button"
          onClick={() => removeCartItem(dishId)}
        >
          Remove
        </button>
      </div>
    </li>
  )
}

export default CartItem
