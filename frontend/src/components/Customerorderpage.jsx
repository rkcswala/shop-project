
import React, { useEffect, useState } from 'react';
import { FaShoppingBag, FaEye } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

import '../style/customerorder.css';
import serverapi from '../serverApi.js';

const Customerorderpage = () => {

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const loginuser = JSON.parse(localStorage.getItem("user")) || 0;
  const loginuserId = loginuser?._id;

 
  const getOrders = async () => {

    try {

      if (!loginuserId) return;

      const response = await fetch(
        `${serverapi}getorderbyid/${loginuserId}`
      );

      const result = await response.json();

      if (result.success) {
        setOrders(result.orders || []);
      } else {
        setOrders([]);
        console.log(result.message);
      }

    } catch (error) {
      console.log("Order Error:", error);
    }

  };

  useEffect(() => {
    getOrders();
  }, []);

  const filteredOrders = orders.filter((order) => {

    if (filter === 'All') return true;

    return order.orderStatus === filter;

  });

  return (

    <div className="order-page">

      {/* Header */}
      <div className="order-header">

        <div>
          <h1>My Orders</h1>
          <p>Check your order details and status</p>
        </div>

        <button onClick={() => navigate('/home')}>
          Continue Shopping
        </button>

      </div>

      {/* Order Count */}
      <div className="order-count">
        <h3>Total Orders: {orders.length}</h3>
      </div>

    
      <div className="orders-list">

        {filteredOrders.length === 0 ? (

          <div className="empty-orders">
            <FaShoppingBag />
            <h2>No Orders Found</h2>
            <p>You haven't placed any orders yet.</p>

            <button onClick={() => navigate('/home')}>
              Start Shopping
            </button>
          </div>

        ) : (

          filteredOrders.map((order) => (

            <div className="order-card" key={order._id}>

              {/* Order Header */}
              <div className="order-card-top">

                <div>
                  <h3>Order #{order._id}</h3>

                  <p>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <span className={`status ${order.orderStatus?.toLowerCase()}`}>
                  {order.orderStatus}
                </span>

              </div>

              {/* Products */}
              {order.products?.map((item, index) => (

                <div className="order-product" key={item._id || index}>

                  <img
                    src={
                      item.image ||
                      "https://cdn-icons-png.flaticon.com/512/679/679922.png"
                    }
                    alt={item.name}
                  />

                  <div className="product-info">

                    <h3>{item.name}</h3>

                    <p>Price: ₹{item.price}</p>

                    <p>Quantity: {item.quantity}</p>

                  </div>

                </div>

              ))}

              {/* Order Footer */}
              <div className="order-footer">

                <div>
                  <p>Payment: {order.paymentMethod}</p>

                  <h3>Total: ₹{order.totalAmount}</h3>
                </div>

                <button onClick={() => setSelectedOrder(order)}>
                  <FaEye /> View Details
                </button>

              </div>

            </div>

          ))

        )}

      </div>

      {/* Details Popup */}
      {selectedOrder && (

        <div className="order-modal">

          <div className="modal-content">

            <button
              className="close-btn"
              onClick={() => setSelectedOrder(null)}
            >
              ×
            </button>

            <h2>Order Details</h2>

            <p><b>Order ID:</b> {selectedOrder._id}</p>

            <p><b>Customer:</b> {selectedOrder.customer?.name}</p>

            <p><b>Phone:</b> {selectedOrder.customer?.phone}</p>

            <p>
              <b>Date:</b> {
                new Date(selectedOrder.createdAt).toLocaleDateString()
              }
            </p>

            <p><b>Status:</b> {selectedOrder.orderStatus}</p>

            <p><b>Payment:</b> {selectedOrder.paymentMethod}</p>

            <hr />

            <h3>Products</h3>

            {selectedOrder.products?.map((item, index) => (

              <div className="modal-product" key={item._id || index}>

                <span>{item.name} × {item.quantity}</span>

                <span>₹{item.price * item.quantity}</span>

              </div>

            ))}

            <hr />

            <p>
              <b>Address:</b> {selectedOrder.address}, {selectedOrder.city}
            </p>

            <p><b>Pincode:</b> {selectedOrder.pincode}</p>

            <h3>Total Amount: ₹{selectedOrder.totalAmount}</h3>

          </div>

        </div>

      )}

    </div>

  );

};

export default Customerorderpage;
