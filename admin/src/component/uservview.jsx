
import React from "react";
import "../style/OrderViewPopup.css";
import {
  FaTimes,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaShoppingBag,
  FaCalendarAlt,
  FaCreditCard
} from "react-icons/fa";

const OrderViewPopup = ({ order, onClose }) => {

  if (!order) return null;

  return (
    <div className="order-modal-overlay" onClick={onClose}>
      <div
        className="order-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="order-modal-header">
          <div>
            <h2>Order Details</h2>
           
          </div>

          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="order-modal-body">

          <div className="order-info-grid">

            <div className="order-info-card">
              <FaUser />
              <div>
                <small>Customer Name</small>
                <h4>{order.customer?.name || order.name || "N/A"}</h4>
              </div>
            </div>

            <div className="order-info-card">
              <FaEnvelope />
              <div>
                <small>Email Address</small>
                <h4>{order.customer?.email || order.email || "N/A"}</h4>
              </div>
            </div>

            <div className="order-info-card">
              <FaPhone />
              <div>
                <small>Phone Number</small>
                <h4>{order.customer?.phone || order.phone || "N/A"}</h4>
              </div>
            </div>

            <div className="order-info-card">
              <FaCalendarAlt />
              <div>
                <small>Order Date</small>
                <h4>
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString()
                    : order.date || "N/A"}
                </h4>
              </div>
            </div>

          </div>

          <div className="order-section">
            <h3><FaMapMarkerAlt /> Delivery Address</h3>
            <p>
              {order.address || order.customer?.address || "Address not available"}
            </p>
          </div>

          <div className="order-section">
            <h3><FaShoppingBag /> Ordered Products</h3>

            <div className="order-product-list">

              {Array.isArray(order.products)
                ? order.products.map((item, index) => (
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
                    <p>{typeof order.products === "string"
                      ? order.products
                      : "No product details available"}</p>
                  )}

            </div>
          </div>

          <div className="order-section payment-section">
            <h3><FaCreditCard /> Payment Details</h3>

            <div className="payment-row">
              <span>Payment Method</span>
              <strong>{order.paymentMethod || order.payment || "COD"}</strong>
            </div>

            <div className="payment-row">
              <span>Order Status</span>
              <strong className="order-status">
                {order.status || "Pending"}
              </strong>
            </div>

            <div className="payment-row total-row">
              <span>Total Amount</span>
              <strong>₹{order.totalAmount || order.amount || 0}</strong>
            </div>

          </div>

        </div>

        <div className="order-modal-footer">
          <button onClick={onClose}>Close</button>
        </div>

      </div>
    </div>
  );
};

export default OrderViewPopup;
