
import React, { useEffect, useState } from 'react';
import {
  FaHome, FaBox, FaShoppingCart, FaUsers,
  FaChartLine, FaCog, FaSignOutAlt,
  FaSearch, FaBell, FaBars, FaDollarSign,
  FaArrowUp, FaArrowDown, FaEllipsisH, FaEnvelope,
  FaPhone,
  FaUser, FaTimes,
  FaUserCircle, FaMapMarkerAlt,
  FaShoppingBag,
  FaCalendarAlt,
  FaCreditCard

} from 'react-icons/fa';
import {
  FaBagShopping, FaWallet, FaUserGroup
} from 'react-icons/fa6';



import serverapi from "../serverapi.js"
import { useNavigate } from 'react-router-dom';


const Dashboard = () => {

  const navigate = useNavigate()

  const [active, setActive] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);


  const [userview, setuserview] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [totaluser, settotaluser] = useState(0)

  const [messageView, setMessageView] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [totalmessage, settotalmessage] = useState(0)
  const [totalproduct, settotalproduct] = useState(0)
  const [totalorder, settotalorder] = useState(0)

  const [order, setorder] = useState([])
  const [orderview, setorderview] = useState(false)
  const [selectorder, setselectorder] = useState(null)


  const [users, setusers] = useState([])
  const [products, setproduct] = useState([])
  const [message, setmessage] = useState([])
  const [page, setPage] = useState(1);

  const limit = 10;

  const start = (page - 1) * limit;

  const product = products.slice(start, start + limit);

  const totalPages = Math.ceil(products.length / limit);

  const menu = [
    { name: 'Dashboard', icon: <FaHome /> },
    { name: 'Products', icon: <FaBox /> },
    { name: 'Orders', icon: <FaShoppingCart /> },
    { name: 'Customers', icon: <FaUsers /> },
    { name: 'Analytics', icon: <FaChartLine /> },
    { name: 'Settings', icon: <FaCog /> }
  ];





  const chartData = [35, 55, 42, 75, 60, 90, 65, 82, 50, 75, 95, 70];

  const handleMenu = (name) => {
    setActive(name);
    setSidebarOpen(false);
  };


  const getuser = async () => {
    try {
      const response = await fetch(`${serverapi}user`);

      const result = await response.json();
      const data = result.userdata || [];
      setusers(data)
      settotaluser(data.length)
      
      

    } catch (error) {
      console.log(error.message);
    }
  };

  const getproduct = async () => {
    try {
      const response = await fetch(`${serverapi}getproduct`);

      const result = await response.json();
      const data = result.products || [];
      setproduct(data)
      settotalproduct(data.length)



    } catch (error) {
      console.log(error.message);
    }
  };

  const getmessage = async () => {
    try {
      const response = await fetch(`${serverapi}getmessage`);

      const result = await response.json();
      const data = result.data || [];
      setmessage(data)
      settotalmessage(data.length)



    } catch (error) {
      console.log(error.message);
    }
  };

  const getorder = async () => {
    try {
      const response = await fetch(`${serverapi}getorders`);

      const result = await response.json();
      const data = result.orders || [];

      setorder(data)
      settotalorder(data.length)



    } catch (error) {
      console.log(error.message);
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${serverapi}deleteproduct/${id}`,
        {
          method: "DELETE"
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      alert(result.message);
      getproduct()

    } catch (error) {
      alert(error.message);
    }
  };

  const deletemessge = async (id) => {

    try {
      const response = await fetch(
        `${serverapi}deletemessage/${id}`,
        {
          method: "DELETE"
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      alert(result.message);
      getmessage()

    } catch (error) {
      alert(error.message);
    }
  };

  const deleteorder = async (id) => {

    try {
      const response = await fetch(
        `${serverapi}deleteorder/${id}`,
        {
          method: "DELETE"
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      alert(result.message);
      getorder()

    } catch (error) {
      alert(error.message);
    }
  };

  const deleteuser = async (id) => {

    try {
      const response = await fetch(
        `${serverapi}deleteuser/${id}`,
        {
          method: "DELETE"
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      alert(result.message);
      getuser()

    } catch (error) {
      alert(error.message);
    }
  };


  useEffect(() => {
    getuser()
    getproduct()
    getmessage()
    getorder()
  }, [])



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
            onClick={() => window.location.href = '/'}
          >
            <FaSignOutAlt />
            <span>Logout</span>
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

            <button className="notification">
              <FaBell />
              <span></span>
            </button>

            <div className="admin-profile">
              <img
                src="https://i.pravatar.cc/100?img=12"
                alt="Admin"
              />
              <div>
                <h4>Admin</h4>
              </div>
            </div>

          </div>

        </header>


        <div className="dashboard-content">


          <div className="welcome-card">
            <div>
              <h2>Welcome to MyStore Dashboard!</h2>
              <p>Here's what's happening with your store today.</p>
              <button onClick={() => handleMenu('Analytics')}>
                View Analytics
              </button>
            </div>

            <div className="welcome-emoji">📊</div>
          </div>

          {/* Stats */}
          <div className="stats-container">

          
            <div className="stat-card customer-card">
              <div className="stat-top">
                <p>Total Customers</p>
                <FaUserGroup />
              </div>
              <h2>👤 {totaluser}</h2>
            </div>

            
            <div className="stat-card product-card">
              <div className="stat-top">
                <p>Total Products</p>
                <FaBox />
              </div>
              <h2>📦 {totalproduct}</h2>
            </div>

           
            <div className="stat-card message-card">
              <div className="stat-top">
                <p>Total Messages</p>
                <FaEnvelope />
              </div>
              <h2>✉️ {totalmessage}</h2>
            </div>

            
            <div className="stat-card order-card">
              <div className="stat-top">
                <p>Total Orders</p>
                <FaBagShopping />
              </div>
              <h2>🛒{totalorder}</h2>
            </div>

           
            <div className="stat-card revenue-card">
              <div className="stat-top">
                <p>Total Revenue</p>
                <FaWallet />
              </div>
              <h2>₹48363.8c</h2>
            </div>

            
            <div className="stat-card sales-card">
              <div className="stat-top">
                <p>Total Sales</p>
                <FaDollarSign />
              </div>
              <h2>23</h2>
            </div>

          </div>

          {/* Analytics */}
          <div className="analytics-grid">

            <div className="analytics-card">

              <div className="card-heading">
                <div>
                  <h3>Sales Analytics</h3>
                  <p>Monthly sales performance</p>
                </div>

                <select defaultValue="2026">
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                </select>
              </div>

              <div className="chart-summary">
                <h2>₹85,450</h2>
                <span>+18.5% this year</span>
              </div>

              <div className="bar-chart">
                {chartData.map((height, index) => (
                  <div className="chart-column" key={index}>
                    <div
                      className="chart-bar"
                      style={{ height: `${height}%` }}
                      title={`${height}%`}
                    ></div>
                    <small>
                      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
                    </small>
                  </div>
                ))}
              </div>

            </div>

            {/* Order Summary */}
            <div className="analytics-card order-summary">

              <div className="card-heading">
                <div>
                  <h3>Order Summary</h3>
                  <p>Orders overview</p>
                </div>
                <FaEllipsisH />
              </div>

              <div className="order-circle">
                <div>
                  <h2>1,250</h2>
                  <p>Total Orders</p>
                </div>
              </div>

              <div className="order-legend">
                <p><span className="dot delivered"></span> Delivered <b>65%</b></p>
                <p><span className="dot pending"></span> Pending <b>25%</b></p>
                <p><span className="dot cancelled"></span> Cancelled <b>10%</b></p>
              </div>

            </div>

          </div>

          {/* Recent Orders */}

          {orderview && selectorder && (
            <div className="order-modal-overlay">
              <div className="order-modal">

                <div className="order-modal-header">
                  <div>
                    <h2>Order Details</h2>
                    <p>Order ID: #{selectorder._id || selectorder.id}</p>
                  </div>

                  <button className="close-btn" onClick={() => setorderview(false)}>
                    <FaTimes />
                  </button>
                </div>

                <div className="order-modal-body">

                  <div className="order-info-grid">

                    <div className="order-info-card">
                      <FaUser />
                      <div>
                        <small>Customer Name</small>
                        <h4>{selectorder.customer?.name || selectorder.name || "N/A"}</h4>
                      </div>
                    </div>

                    <div className="order-info-card">
                      <div>
                        <span>Total Amount: </span>
                      <strong>₹ {selectorder.totalAmount || selectorder.amount || 0}</strong>
                      </div>
                    </div>

                    <div className="order-info-card">
                      <FaPhone />
                      <div>
                        <small>Phone Number</small>
                        <h4>{selectorder.customer?.phone || selectorder.phone || "N/A"}</h4>
                      </div>
                    </div>

                    <div className="order-info-card">
                      <FaCalendarAlt />
                      <div>
                        <small>Order Date</small>
                        <h4>
                          {selectorder.createdAt
                            ? new Date(selectorder.createdAt).toLocaleDateString()
                            : selectorder.date || "N/A"}
                        </h4>
                      </div>
                    </div>

                  </div>

                  <div className="order-section">
                    <h3><FaMapMarkerAlt /> Delivery Address</h3>
                    <p>
                      {selectorder.address || selectorder.customer?.address},
                      city- {selectorder.city},
                      pincode-  {selectorder.pincode}
                    </p>
                  </div>

                  <div className="order-section">
                    <h3><FaShoppingBag /> Ordered Products</h3>

                    <div className="order-product-list">

                      {Array.isArray(selectorder.products)
                        ? selectorder.products.map((item, index) => (
                          <div className="order-product" key={item._id || item.id || index}>

                            <div className="product-details">
                              {item.image && (
                                <img src={item.image} alt={item.name} />
                              )}

                              <div>
                                <h4>{item.name || "Product"}</h4>
                                <p>Quantity: {item.quantity || 1}</p>
                              </div>
                            </div>

                            <h4>₹{item.price || 0}</h4>

                          </div>
                        ))
                        : (
                          <p>{typeof selectorder.products === "string"
                            ? selectorder.products
                            : "No product details available"}</p>
                        )}

                    </div>
                  </div>

                  <div className="order-section payment-section">
                    <h3><FaCreditCard /> Payment Details</h3>

                    <div className="payment-row">
                      <span>Payment Method</span>
                      <strong>{selectorder.paymentMethod || selectorder.payment || "COD"}</strong>
                    </div>

                    <div className="payment-row">
                      <span>Order Status</span>
                      <strong className="order-status">
                        {selectorder.status || "Pending"}
                      </strong>
                    </div>


                  </div>

                </div>



              </div>
            </div>
          )}
          <div className="recent-orders">

            <div className="card-heading">
              <div>
                <h3>Recent Orders</h3>
                <p>Latest customer orders</p>
              </div>

              <button onClick={() => handleMenu('Orders')}>
                View All
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Address</th>
                    <th>Pincode</th>
                    <th>Product</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {order.map((item, index) => (
                    <tr key={item._id || index}>
                      <td>{item._id}</td>

                      <td>{item.customer?.name}</td>
                      <td>{item.address} </td>
                      <td>{item.pincode} </td>

                      <td>
                        {item.products?.map((product, i) => (
                          <div key={product.productId || i}>
                            {product.name} (Qty: {product.quantity || 1})
                          </div>
                        ))}
                      </td>

                      <td>
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString("en-IN")
                          : "N/A"}
                      </td>
                      <td>
                        ₹{item.products?.reduce(
                          (total, product) =>
                            total + Number(product.price || 0) * Number(product.quantity || 1),
                          0
                        )}
                      </td>

                      <td>
                        <span className={`status ${(item.status || "pending").toLowerCase()}`}>
                          {item.status || "Pending"}
                        </span>
                      </td>
                      <td>
                        <div className='table-button'>
                          <button className="view" onClick={() => {
                            setorderview(true);
                            setselectorder(item);
                          }}> View </button>
                          <button className='delete' onClick={() => deleteorder(item._id)}>delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>

          {/*  login users */}
          {userview && (

            <div className="user-profile-card">

              <div className="user-profile-header">
                <button className='arrorbtn' onClick={() => setuserview(false)}> <FaTimes /> </button>
                <div className="user-profile">
                  <div className="user-profile-image">
                    <img src={selectedUser.image} alt={selectedUser.name} />
                  </div>

                  <div>
                    <h2>{selectedUser.name}</h2>
                    <p>MyStore Customer</p>
                  </div>
                </div>


              </div>

              <div className="user-profile-info">

                <h3>Personal Information</h3>

                <div className="user-info-item">
                  <FaUser />
                  <div>
                    <span>Full Name</span>
                    <h4>{selectedUser.name || "Not Available"}</h4>
                  </div>
                </div>

                <div className="user-info-item">
                  <FaEnvelope />
                  <div>
                    <span>Email Address</span>
                    <h4>{selectedUser.email || "Not Available"}</h4>
                  </div>
                </div>

                <div className="user-info-item">
                  <FaPhone />
                  <div>
                    <span>Phone Number</span>
                    <h4>{selectedUser.phone || "Not Available"}</h4>
                  </div>
                </div>

              </div>


            </div>
          )}

          <div className="recent-orders">

            <div className="card-heading">
              <h3>Login Users</h3>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Sr No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Image</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {users.map((user, index) => (
                    <tr key={user.id}>
                      <td>{index + 1}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.address}</td>
                      <td>
                        <img
                          src={user.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                          alt={user.name}
                          width="40px"
                          height="40px"
                          style={{
                            borderRadius: "50%",
                            objectFit: "cover"
                          }}
                        />
                      </td>
                      <td>
                        <div className='table-button'>
                          <button
                            className="view"
                            onClick={() => {
                              setSelectedUser(user);
                              setuserview(true);
                            }}
                          >
                            View
                          </button>
                          <button className='delete' onClick={() => deleteuser(user._id)}>delete</button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>

          {/* all products in shop */}


          <div className="recent-orders">

            <div className="card-heading">
              <h3>All products In shop</h3>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Sr No</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Discription</th>
                    <th>Image</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {product.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.price}</td>
                      <td>{item.category}</td>
                      <td>{item.description}</td>
                      <td>
                        <img
                          src={item.image}
                          alt={item.name}
                          width="50px"
                          height="50px"

                        />
                      </td>

                      <td>
                        <div className='table-button'>
                          <button className='edit' onClick={() => navigate(`/updateproduct/${item._id}`)}>edit</button>
                          <button className='delete' onClick={() => deleteProduct(item._id)}>delete</button>
                        </div>
                      </td>

                    </tr>
                  ))}
                  <div className="pagination">
                    <span>{page} / {totalPages}</span>
                    <button
                      disabled={page === 1}
                      onClick={() => setPage(page - 1)}
                    >
                      -
                    </button>

                    <button
                      disabled={page === totalPages || totalPages === 0}
                      onClick={() => setPage(page + 1)}
                    >
                      +
                    </button>

                  </div>
                </tbody>

              </table>
            </div>

          </div>


          {/* all mesages */}

          {messageView && selectedMessage && (
            <div className="message-overlay">

              <div className="message-popup">

                <div className="message-header">
                  <h2>Message Details</h2>

                  <button
                    className="message-close"
                    onClick={() => setMessageView(false)}
                  >
                    <FaTimes />
                  </button>
                </div>

                <div className="message-body">

                  <div className="message-user">
                    <FaUserCircle className="message-user-icon" />

                    <div>
                      <h3>{selectedMessage.name}</h3>
                      <p>Customer Message</p>
                    </div>
                  </div>

                  <div className="message-info">
                    <p>
                      <FaEnvelope />
                      <strong>Email:</strong> {selectedMessage.email}
                    </p>

                    <p>
                      <FaPhone />
                      <strong>Phone:</strong> {selectedMessage.phone}
                    </p>
                  </div>

                  <div className="message-content">
                    <h4>Message</h4>

                    <p>{selectedMessage.message}</p>
                  </div>

                </div>

              </div>
            </div>
          )}

          <div className="recent-orders">

            <div className="card-heading">
              <h3>Cstomers Messages </h3>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Sr No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {message.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.subject}</td>
                      <td>{item.message}</td>


                      <td>
                        <div className='table-button'>
                          <button
                            className="view"
                            onClick={() => {
                              setSelectedMessage(item);
                              setMessageView(true);
                            }}
                          >
                            View
                          </button>
                          <button className='delete' onClick={() => deletemessge(item._id)}>delete</button>
                        </div>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>
            </div>

          </div>



          {/* Bottom Section */}
          <div className="bottom-grid">

            <div className="bottom-card">
              <div className="card-heading">
                <h3>Top Selling Products</h3>
                <button onClick={() => handleMenu('Products')}>View All</button>
              </div>

              <div className="top-product">
                <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100" alt="T-Shirt" />
                <div>
                  <h4>Men T-Shirt</h4>
                  <p>125 items sold</p>
                </div>
                <b>₹499</b>
              </div>

              <div className="top-product">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100" alt="Shoes" />
                <div>
                  <h4>Sports Shoes</h4>
                  <p>98 items sold</p>
                </div>
                <b>₹1499</b>
              </div>

              <div className="top-product">
                <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100" alt="Bag" />
                <div>
                  <h4>Hand Bag</h4>
                  <p>85 items sold</p>
                </div>
                <b>₹799</b>
              </div>

            </div>

            <div className="bottom-card quick-actions">
              <h1>Quick Actions</h1>

              <button onClick={() => navigate('/addproduct')}>
                + Add New Product
              </button>

              <button onClick={() => handleMenu('Orders')}>
                View All Orders
              </button>

              <button onClick={() => handleMenu('Customers')}>
                Manage Customers
              </button>

            </div>

          </div>

          <footer className="dashboard-footer">
            © 2026 MyStore Admin Dashboard. All Rights Reserved.
          </footer>

        </div>

      </main>

    </div>
  );
};

export default Dashboard;
