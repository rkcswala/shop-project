
import React from 'react';
import '../style/Service.css';

const Service = ()=> {
  const services = [
    {
      icon: '🚚',
      title: 'Fast Delivery',
      desc: 'Get your favorite products delivered quickly and safely to your doorstep.'
    },
    {
      icon: '🔒',
      title: 'Secure Payment',
      desc: 'Enjoy safe and secure online payment with multiple payment options.'
    },
    {
      icon: '⭐',
      title: 'Best Quality',
      desc: 'We provide premium quality products at affordable prices.'
    },
    {
      icon: '🎧',
      title: '24/7 Support',
      desc: 'Our support team is always ready to help you with your questions.'
    },
    {
      icon: '🔄',
      title: 'Easy Returns',
      desc: 'Easy return and exchange options for a comfortable shopping experience.'
    },
    {
      icon: '📦',
      title: 'Order Tracking',
      desc: 'Track your orders anytime and stay updated about your delivery.'
    }
  ];

  return (
    <div className="service-page">

      {/* Hero Section */}
      <section className="service-hero">
        <h1>Our Services</h1>
        <p>
          We provide the best shopping experience with
          quality products and excellent services.
        </p>
        <button>Explore Services</button>
      </section>

      {/* Service Cards */}
      <section className="service-section">
        <h2>What We Offer</h2>
        <p className="service-subtitle">
          Enjoy convenient and reliable shopping services.
        </p>

        <div className="service-container">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <span className="service-icon">
                {service.icon}
              </span>

              <h3>{service.title}</h3>

              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shopping Experience */}
      <section className="shopping-section">
        <div className="shopping-image">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
            alt="Online Shopping"
          />
        </div>

        <div className="shopping-content">
          <h2>Enjoy a Better Shopping Experience</h2>
          <p>
            Our goal is to make online shopping simple,
            affordable and enjoyable. From browsing products
            to receiving your order, we take care of everything.
          </p>

          <ul>
            <li>✔ Quality Products</li>
            <li>✔ Affordable Prices</li>
            <li>✔ Fast and Safe Delivery</li>
            <li>✔ Friendly Customer Support</li>
          </ul>

          <button>Shop Now</button>
        </div>
      </section>

      {/* Call to Action */}
      <section className="service-cta">
        <h2>Ready to Start Shopping?</h2>
        <p>Discover amazing products at the best prices.</p>
        <button>Shop Now</button>
      </section>

    </div>
  );
}

export default Service;