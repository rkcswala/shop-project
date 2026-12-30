import React from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Signup from './components/Signup'
import Footer from './components/Footer'
import Productdetails from './pages/Productdetails'
import Order from './pages/Order'
import Main from './pages/Main'
import Edit from './components/Edit'
import Userprofile from './components/Userprofile'

import Men from './category/Men'
import Women from './category/Women'
import Shoes from './category/Shoes'
import Bags from './category/Bags'
import Customerorderpage from './components/Customerorderpage'
import Wallet from './components/Wallet'
import Privacy from './components/Privacy'
import Setting from './components/Setting'


const App = () => {



  return (
    <>
     <Navbar/>
      <div className="main-content">
        <Routes>

          <Route path='/' element={<Main />} />
          <Route path='/home' element={<Home/>} />
          <Route path='/about' element={<About />} />
          <Route path='/service' element={<Service />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/productdetails/:id' element={<Productdetails />} />
          <Route path='/order'element={<Order/>} /> 
          <Route path='/edit'element={<Edit/>} /> 
          <Route path='/userprofile'element={<Userprofile/>} />
          <Route path='/customerorder' element={<Customerorderpage/>} />
          <Route path='wallet' element={<Wallet/>} />
          <Route path='privacy' element={<Privacy/>} />
          <Route  path='setting' element={<Setting/>}  />


          {/* categeory routes */}

          <Route path='men'element={<Men/>} />
          <Route path='women'element={<Women/>} />
          <Route path='shoes'element={<Shoes/>} />
          <Route path='bags'element={<Bags/>} />

        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App
