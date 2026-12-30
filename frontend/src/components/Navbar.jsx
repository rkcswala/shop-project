
import React, { useState } from 'react';

import { Link, NavLink, useNavigate } from 'react-router-dom';

import {
  FaShoppingBag,
  FaShoppingCart,
  FaWallet,
  FaShieldAlt,
  FaCog,
  FaSignInAlt,
  FaSearch,
  FaUser,
  FaUserEdit

} from 'react-icons/fa';

const Navbar = () => {

  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState('');
  const [login, setLogin] = useState(false);

  const navigate = useNavigate();


  const loginuser = JSON.parse(localStorage.getItem("user")) || 0;


  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      console.log('Search:', search);
    }
  };


  const handleLogout = () => {
    localStorage.removeItem("user");
    setLogin(false);
    navigate("/");
  };

  return (

    <nav className="navbar">

      <div className="logo" onClick={() => setLogin(!login)}
        style={{ cursor: "pointer" }}>
        <img
          src="splogo.png"
          alt="mystore logo"
          width="100px"
          height="70px"
        />
      </div>


      <ul className={`nav-links ${menu ? 'active' : ''}`}>

        <li><NavLink to="/home">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/service">Services</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>

      </ul>

      <div className="nav-right">
        <Link to={"/cart"}>
          <FaShoppingCart className='cart-icon' />
        </Link>


        <form className="search-box" onSubmit={handleSearch}>

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">
            <FaSearch />
          </button>

        </form>


        {login && (

          <div className="st-container">


            <div className="st-top">

              <div className="customer-info">

                <img
                  src={
                    loginuser !== 0
                      ? loginuser.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                      : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="Customer"
                />

                <div>

                  <h3>
                    {loginuser !== 0
                      ? loginuser.name || "Customer"
                      : "Customer"}
                  </h3>

                  <p>Welcome to MyStore</p>

                </div>

              </div>
              <h3 onClick={() => navigate('/edit')}><FaUserEdit className="user-icon" /></h3>


            </div>

            {/* Setting Links */}
            <div className="setting-links">

              <Link
                to={loginuser !== 0 ? "/customerorder" : "/login"}
                className="setting-link"
              >
                <FaShoppingBag />
                <span>My Orders</span>
              </Link>

              <Link
                to={loginuser !== 0 ? "/userprofile" : "/login"}
                className="setting-link"
              >
                <FaUser />
                <span>My Profile</span>
              </Link>

              <Link to={loginuser !== 0 ? "/wallet" : "/login"} className="setting-link">
                <FaWallet />
                <span>Wallet</span>
              </Link>

              <Link to={loginuser !== 0 ? "/privacy" : "/login"} className="setting-link">
                <FaShieldAlt />
                <span>Privacy Policy</span>
              </Link>

              <Link to={loginuser !== 0 ? "/setting" : "/login"} className="setting-link">
                <FaCog />
                <span>Settings</span>
              </Link>

            </div>


            <div className="setting-footer">

              {loginuser === 0 ? (

                <Link to="/login" className="login-button">
                  <FaSignInAlt />
                  Login
                </Link>

              ) : (

                <button
                  className="login-button"
                  onClick={handleLogout}
                >
                  <FaSignInAlt />
                  Logout
                </button>

              )}

            </div>

          </div>

        )}

      </div>

    </nav>

  );
};

export default Navbar;
