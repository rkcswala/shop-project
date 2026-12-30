
import React, { useState } from 'react';
import serverapi from '../serverApi';
import { useNavigate } from 'react-router-dom';


export default function Signup() {

  const navigate = useNavigate()
  const [formdata, setFormdata] = useState({
    name: '',
    email: '',
    password: '',


  });



  const handleChange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${serverapi}sign`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formdata),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message);
        return;
      }

      alert(result.message);
      navigate('/home')

      setFormdata({
        name: "",
        email: "",
        password: "",
      });

    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <div className="signup-container">

      <form className="signup-form" onSubmit={handleSubmit}>

        <h1>Create Account</h1>
        <p>Sign up to get started</p>


        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formdata.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formdata.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formdata.password}
            onChange={handleChange}
            required
          />
        </div>



        <button type="submit" className="signup-btn">
          Create Account
        </button>

        <p className="login-text">
          Already have an account? <a href="/login">Login</a>
        </p>

      </form>
    </div>
  );
}
