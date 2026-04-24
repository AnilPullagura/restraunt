import Cookies from 'js-cookie'

import {Redirect, Route} from 'react-router-dom'

const Protect = props => {
  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken === undefined) {
    return <Redirect to="/login" />
  } else {
    return <Route {...props} />
  }
}

export default Protect
