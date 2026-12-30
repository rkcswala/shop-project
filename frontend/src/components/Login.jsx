
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import serverapi from '../serverApi'
import { useDispatch } from 'react-redux'
import {customerdetails} from '../redux/customerSlice'



const Login = () => {

  const navigate = useNavigate()
  const dispatch = useDispatch()

  
 
  

  const [showPassword, setShowPassword] = useState(false)

  const [formdata, setFormdata] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${serverapi}login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formdata),
      });

      const result = await response.json();
      const data = result.existUser

     
      

      if (!response.ok) {
        alert(result.message);
        return;
      }
      
      dispatch(customerdetails(data))
       localStorage.setItem("user", JSON.stringify(data));
        
       
     

      alert(result.message);
      navigate('/home')
      
     

      setFormdata({
        email: "",
        password: "",
      });

    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>Please login to your account</p>
        </div>

        <form onSubmit={handleSubmit}>


          <div className="login-input">
            <label>Email Address</label>

            <div className="input-box">
              <FiMail />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formdata.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          <div className="login-input">
            <label>Password</label>

            <div className="input-box">
              <FiLock />

              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={formdata.password}
                onChange={handleChange}
                required
              />

              <span
                className="password-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>
            </div>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

        <div className="signup-link">
          <p>
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>
        </div>

      </div>

    </div>
  )
}

export default Login
