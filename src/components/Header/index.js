import {NavLink, withRouter} from 'react-router-dom'
import {useContext} from 'react'
import Cookies from 'js-cookie'
import {IoIosCart} from 'react-icons/io'
import CartContext from '../CartContext'
import './index.css'

const Header = props => {
  const {cartList} = useContext(CartContext)
  const count = cartList.length

  const logout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <div className="header">
      <nav>
        <NavLink className="nav-item" activeClassName="active" to="/">
          Home
        </NavLink>
        <NavLink activeClassName="active" className="nav-item" to="/cart">
          Cart
        </NavLink>
      </nav>
      <div className="cart-symbol">
        <p className="my-order">My Orders</p>
        <NavLink to="/cart">
          <button data-testid="cart" className="cart">
            <IoIosCart className="cart-icon" />
          </button>
        </NavLink>
        <p>{count}</p>
        <button onClick={logout} className="logout" type="button">
          logout
        </button>
      </div>
    </div>
  )
}

export default withRouter(Header)
