import {useState} from 'react'
import {Switch, Route, BrowserRouter} from 'react-router-dom'
import Home from './components/Home'
import CartContext from './components/CartContext'
import Login from './components/Login'
import Protect from './components/Protect'
import Cart from './components/Cart'

import './App.css'

const App = () => {
  const [cartList, setCartItem] = useState([])

  const removeAllCartItems = () => {
    setCartItem([])
  }

  const addCartItem = dish => {
    const isAlreadyExists = cartList.find(each => each.dishId === dish.dishId)

    if (isAlreadyExists) {
      setCartItem(prevList =>
        prevList.map(each => {
          if (each.dishId === dish.dishId) {
            return {...each, quantity: each.quantity + 1}
          }
          return each
        }),
      )
    } else {
      setCartItem(prevList => [...prevList, dish])
    }
  }

  const removeCartItem = id => {
    setCartItem(prevState => prevState.filter(each => each.dishId !== id))
  }

  const incrementCartItemQuantity = id => {
    setCartItem(prevList =>
      prevList.map(each => {
        if (each.dishId === id) {
          return {...each, quantity: each.quantity + 1}
        }
        return each
      }),
    )
  }

  const decrementCartItemQuantity = id => {
    const product = cartList.find(each => each.dishId === id)
    if (product.quantity > 1) {
      setCartItem(prevList =>
        prevList.map(each => {
          if (each.dishId === id) {
            return {...each, quantity: each.quantity - 1}
          }
          return each
        }),
      )
    } else {
      removeCartItem(id)
    }
  }

  return (
    <BrowserRouter>
      <CartContext.Provider
        value={{
          cartList,
          addCartItem,
          removeCartItem,
          removeAllCartItems,
          incrementCartItemQuantity,
          decrementCartItemQuantity,
        }}
      >
        <Switch>
          <Protect exact path="/" component={Home} />
          <Route exact path="/login" component={Login} />
          <Protect exact path="/cart" component={Cart} />
        </Switch>
      </CartContext.Provider>
    </BrowserRouter>
  )
}

export default App
