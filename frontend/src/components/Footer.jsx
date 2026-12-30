
import React from 'react';
import { Link } from 'react-router-dom';


function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-content">

        <div>
          <h2>MyStore</h2>
          <p>Your Style, Your Choice, Your Store.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#service">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Categories</h3>
          <Link to="/men">Men</Link>
          <Link to="/women">Women</Link>
          <Link to="/shoes">Shoes</Link>
          <Link to="/bags">Bags</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MyStore. All Rights Reserved.</p>
      </div>

    </footer>

  );
}

export default Footer;
