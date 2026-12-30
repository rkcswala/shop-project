import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaLock,
  FaBell,
  FaShieldAlt,
  FaQuestionCircle,
  FaSignOutAlt,
  FaChevronRight,
  FaArrowLeft
} from "react-icons/fa";
import '../style/setting.css'

const Setting = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(true);
  const [offers, setOffers] = useState(false);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="setting-page">

      <div className="setting-container">

        <div className="setting-title">
          <h1>Account Settings</h1>
          <p>Manage your account and preferences</p>
        </div>

        <div className="setting-group">
          <h3>Account</h3>

          <Link to="/userprofile" className="setting-item">
            <FaUser className="setting-item-icon" />
            <div>
              <h4>My Profile</h4>
              <p>Manage your personal information</p>
            </div>
            <FaChevronRight className="setting-arrow" />
          </Link>

          <Link to="#" className="setting-item">
            <FaLock className="setting-item-icon" />
            <div>
              <h4>Change Password</h4>
              <p>Update your account password</p>
            </div>
            <FaChevronRight className="setting-arrow" />
          </Link>
        </div>

        <div className="setting-group">
          <h3>Preferences</h3>

          <div className="setting-item">
            <FaBell className="setting-item-icon" />
            <div>
              <h4>Order Notifications</h4>
              <p>Receive updates about your orders</p>
            </div>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
          </div>

          <div className="setting-item">
            <FaBell className="setting-item-icon" />
            <div>
              <h4>Offers & Promotions</h4>
              <p>Receive offers and discount updates</p>
            </div>
            <input
              type="checkbox"
              checked={offers}
              onChange={() => setOffers(!offers)}
            />
          </div>
        </div>

        <div className="setting-group">
          <h3>Support & Privacy</h3>

          <Link to="#" className="setting-item">
            <FaShieldAlt className="setting-item-icon" />
            <div>
              <h4>Privacy Policy</h4>
              <p>Read our privacy policy</p>
            </div>
            <FaChevronRight className="setting-arrow" />
          </Link>

          <Link to="#" className="setting-item">
            <FaQuestionCircle className="setting-item-icon" />
            <div>
              <h4>Help & Support</h4>
              <p>Contact our support team</p>
            </div>
            <FaChevronRight className="setting-arrow" />
          </Link>
        </div>

        <div className="setting-group">
          <button className="logout-button" onClick={logout}>
            <FaSignOutAlt />
            Logout
          </button>
        </div>

      </div>
    </div>
  );
};

export default Setting;