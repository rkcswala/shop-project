
import React, { useState } from 'react';
import {
  FaHome, FaBox, FaShoppingCart, FaUsers,
  FaChartLine, FaCog, FaSignOutAlt,
  FaSearch, FaBell, FaBars, FaTimes, FaUserShield, FaEye, FaEyeSlash


} from 'react-icons/fa';

import { useNavigate } from 'react-router-dom';
import serverapi from '../serverapi.js'


const Dash = () => {

  const navigate = useNavigate()

  const [active, setActive] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [login, setlogin] = useState(false)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const menu = [
    { name: 'Dashboard', icon: <FaHome /> },
    { name: 'Products', icon: <FaBox /> },
    { name: 'Orders', icon: <FaShoppingCart /> },
    { name: 'Customers', icon: <FaUsers /> },
    { name: 'Analytics', icon: <FaChartLine /> },
    { name: 'Settings', icon: <FaCog /> }
  ];
  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(`${serverapi}adminlogin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    const result = await response.json();

    if (result.success) {
      alert("Admin Login Successful");
      navigate("/dashboard");
    } else {
      alert(result.message);
    }

  } catch (error) {
    console.log(error);
    alert("Server Error");
  }
};



  return (
    <div className="dashboard">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

        <div className="dashboard-logo">
          <h2>My<span>Store</span></h2>
          <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>×</button>
        </div>


        <div className="sidebar-menu">
          {menu.map((item) => (
            <div
              key={item.name}
              className={`menu-item ${active === item.name ? 'active' : ''}`}
              onClick={() => handleMenu(item.name)}
            >
              {item.icon}
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="menu-item">
            <FaCog />
            <span>Help & Support</span>
          </div>

          <div
            className="menu-item logout"
            onClick={() => setlogin(true)}
          >
            <FaSignOutAlt />
            <span>Login</span>
          </div>
        </div>

      </aside>

      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}


      <main className="dashboard-main">


        <header className="dashboard-header">

          <div className="header-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}>
              <FaBars />
            </button>

            <div>
              <h2>{active}</h2>
              <p>Welcome back, Admin 👋</p>
            </div>
          </div>

          <div className="header-right">

            <div className="search-box">
              <FaSearch />
              <input type="text" placeholder="Search anything..." />
            </div>

            <div className="admin-profile">
              <img
                src="https://i.pravatar.cc/100?img=12"
                alt="A"
              />

            </div>

          </div>

        </header>

        {login && (
          <div className="admin-overlay">

            <div className="admin-popup">
             
              <button className="admin-close" >
                <FaTimes />
              </button>

              <div className="admin-logo">
                <FaUserShield />
              </div>

              <h2>Admin Login</h2>

              <form onSubmit={handleLogin}>

                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <label>Password</label>

                <div className="admin-password">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <span onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>

                <button
                  type="submit"
                  className="admin-login-btn"
                 
                >
                 Login
                </button>

              </form>

            </div>
          </div>
        )}


        <div className="dashboard-content">

          <h1 style={{ justifyContent: 'center', textAlign: 'center', marginTop: '100px' }}>🖐️Welcome  to Admin Dashboard❤️</h1>

        </div>

      </main>

    </div>
  );
};

export default Dash;
