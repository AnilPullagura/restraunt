import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import {useState, useEffect} from 'react'

import './index.css'
const Login = props => {
  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Redirect to="/" />
  }
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const api = 'https://apis.ccbp.in/login'

  const onsetUsername = e => {
    setUsername(e.target.value)
  }
  const onsetPassword = e => {
    setPassword(e.target.value)
  }

  const setToken = token => {
    Cookies.set('jwt_token', token, {expires: 2})
    const {history} = props
    history.replace('/')
  }

  const login = async e => {
    e.preventDefault()
    const user = {
      username,
      password,
    }
    const options = {
      method: 'POST',
      body: JSON.stringify(user),
    }
    try {
      const response = await fetch(api, options)
      if (response.ok) {
        const data = await response.json()
        setToken(data.jwt_token)
      } else {
        const data = await response.json()
        setErr(data.error_msg)
      }
    } catch (er) {
      setErr(er.message)
    }
  }

  return (
    <div className="login-box">
      <form onSubmit={login}>
        <label htmlFor="username">USERNAME</label>
        <input
          value={username}
          id="username"
          type="text"
          placeholder="username"
          onChange={onsetUsername}
        />
        <label htmlFor="password">PASSWORD</label>
        <input
          onChange={onsetPassword}
          value={password}
          id="password"
          type="password"
          placeholder="password"
        />
        <button type="submit">Login</button>
        {err && <p>{err}</p>}
      </form>
    </div>
  )
}
export default Login
