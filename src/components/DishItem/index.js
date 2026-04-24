import {useState, useContext} from 'react'
import CartContext from '../CartContext'

import './index.css'

const DishItem = props => {
  const [quantity, setQuantity] = useState(0)
  const {addCartItem} = useContext(CartContext)
  const {details} = props
  const {
    dishId,
    availability,
    calories,
    dishCurrency,
    discription,
    dishImage,
    dishName,
    dishPrice,
    addOn,
  } = details

  const onIncrement = () => setQuantity(prev => prev + 1)
  const onDecrement = () => setQuantity(prev => (prev > 0 ? prev - 1 : 0))

  const onAddBtnClick = () => {
    addCartItem({...details, quantity})
  }

  return (
    <li className="item">
      <div className="name-box">
        <h1 className="name">{dishName}</h1>
        <p className="sar">
          {dishCurrency} {dishPrice}
        </p>
        <p className="discription">{discription}</p>

        {availability ? (
          <div className="cart-box-container">
            <div className="quantity-control">
              <button onClick={onDecrement} className="remove" type="button">
                -
              </button>
              <p>{quantity}</p>
              <button onClick={onIncrement} className="add" type="button">
                +
              </button>
            </div>

            {availability && (
              <button
                className="add-cart"
                type="button"
                onClick={onAddBtnClick}
              >
                ADD TO CART
              </button>
            )}
          </div>
        ) : (
          <p className="not-available">Not Available</p>
        )}

        {addOn.length > 0 && <p className="custom">Customizations available</p>}
      </div>

      <p className="calories">{calories} calories</p>
      <img className="dish-image" src={dishImage} alt={dishName} />
    </li>
  )
}

export default DishItem
