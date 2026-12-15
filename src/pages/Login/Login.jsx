import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import { signup, login } from '../../firebase'
import { useNavigate } from 'react-router-dom'

function Login() {

  const [signState, setSignState] = useState("Sign In")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const userAuth = async (e) => {
    e.preventDefault()

    try {
      if (signState === "Sign In") {
        await login(email, password)
      } else {
        await signup(name, email, password)
      }

      navigate('/')

    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className='login'>

      <img src={logo} className='login-logo' alt="" />

      <div className='login-form'>

        <h1>{signState}</h1>

        <form onSubmit={userAuth}>

          {signState === "Sign Up" &&
            <input
              type="text"
              placeholder='Your name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          }

          <input
            type="email"
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type='submit'>{signState}</button>

          <div className='form-help'>

            <div className='remember'>
              <input type="checkbox" id='remember' />
              <label htmlFor='remember'>Remember Me</label>
            </div>

            <p>Need Help?</p>

          </div>

        </form>

        <div className='form-switch'>

          {signState === "Sign In" ?
            <p>New to Netflix?
              <span onClick={() => setSignState("Sign Up")}>
                Sign Up Now
              </span>
            </p>
            :
            <p>Already have account?
              <span onClick={() => setSignState("Sign In")}>
                Sign In Now
              </span>
            </p>
          }

        </div>

      </div>
    </div>
  )
}

export default Login