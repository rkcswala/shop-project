
import React from 'react';
import '../style/About.css';

const About =()=> {
  return (
    <div className="about-page">

     
      <section className="about-hero">
        <div>
          <h1>About Our Store</h1>
          <p>
            Welcome to our store! We bring you the best
            products with quality, style and affordable prices.
          </p>
          <button>Explore Products</button>
        </div>
      </section>

      {/* About Section */}
      <section className="about-container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
            alt="Our Store"
          />
        </div>

        <div className="about-content">
          <h2>Who We Are</h2>
          <p>
            We are passionate about providing the best shopping
            experience to our customers. Our store offers a wide
            range of quality products at affordable prices.
          </p>
          <p>
            Customer satisfaction is our priority. We believe
            in quality, trust and excellent customer service.
          </p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>
            To provide high-quality products at reasonable
            prices and make shopping easy for everyone.
          </p>
        </div>

        <div className="mission-card">
          <h2>Our Vision</h2>
          <p>
            To become a trusted online shopping destination
            by delivering quality and customer satisfaction.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="choose-section">
        <h2>Why Choose Us?</h2>

        <div className="choose-container">
          <div className="choose-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>Quick and reliable delivery at your doorstep.</p>
          </div>

          <div className="choose-card">
            <span>⭐</span>
            <h3>Best Quality</h3>
            <p>We provide high-quality products.</p>
          </div>

          <div className="choose-card">
            <span>💰</span>
            <h3>Affordable Price</h3>
            <p>Best products at reasonable prices.</p>
          </div>

          <div className="choose-card">
            <span>❤️</span>
            <h3>Customer Support</h3>
            <p>We are always here to help you.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
export default About