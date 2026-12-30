
import React from 'react';
import products from '../data/product';
import { useNavigate } from 'react-router-dom';
import '../style/Main.css';

const Main = () => {

  const navigate = useNavigate();

  
  const addToCart = () => {
    navigate('/login');
  };

  return (
    <>

      <section className="hero" id="home">

        <div className="hero-content">

          <h1>Discover Your Style</h1>

          <h2>Welcome to MyStore</h2>

          <p>
            Shop the latest trends and get your
            favourite products at amazing prices.
            Explore clothes, shoes and accessories.
          </p>

          <button onClick={() => navigate('/login')}>
            Shop Now
          </button>

        </div>

      </section>


     
      <section className="categories">

        <h2>Shop By Category</h2>

        <p className="section-desc">
          Explore our latest fashion collections.
        </p>

        <div className="category-list">

          <div
            className="category-card"
           
          >
            <img
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
              alt="Men"
            />
            <h3>Men</h3>
          </div>

          <div
            className="category-card"
            
          >
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400"
              alt="Women"
            />
            <h3>Women</h3>
          </div>

          <div
            className="category-card"
            
          >
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
              alt="Shoes"
            />
            <h3>Shoes</h3>
          </div>

          <div
            className="category-card"
            
          >
            <img
              src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
              alt="Bags"
            />
            <h3>Bags</h3>
          </div>

        </div>

      </section>



      <section className="products" id="products">

        <h2>Featured Products</h2>

        <p className="section-desc">
          Check out our popular products.
        </p>

        <div className="product-list">

          {products.slice(0, 8).map((item) => (

            <div className="product-card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="viewdetails">

                <h3>{item.name}</h3>

                <p>
                  View Details
                </p>

              </div>

              <h3 className="product-price">
                ₹{item.price}
              </h3>

              <button onClick={addToCart}>
                Add To Cart
              </button>

            </div>

          ))}

        </div>

        <button
          className="view-all-btn"
          
        >
          View All Products
        </button>

      </section>



      <section className="about-section" id="about">

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800"
            alt="About MyStore"
          />

        </div>

        <div className="about-content">

          <h1>
            About <span>MyStore</span>
          </h1>

          <p>
            MyStore is your destination for modern fashion
            and lifestyle products. We provide quality products,
            affordable prices and a smooth shopping experience.
          </p>

          <p>
            Our goal is to make online shopping easy,
            enjoyable and accessible for everyone.
          </p>

          <button onClick={() => navigate('/products')}>
            Explore Products
          </button>

        </div>

      </section>


      
      <section className="service-section" id="service">

        <h1>Our Services</h1>

        <p className="section-desc">
          We provide the best shopping experience.
        </p>

        <div className="service-container">

          <div className="service-card">
            <h2>👕</h2>
            <h3>Quality Products</h3>
            <p>
              Explore high-quality clothes and fashion products.
            </p>
          </div>

          <div className="service-card">
            <h2>🚚</h2>
            <h3>Fast Delivery</h3>
            <p>
              Get your favorite products delivered to your doorstep.
            </p>
          </div>

          <div className="service-card">
            <h2>💳</h2>
            <h3>Secure Payment</h3>
            <p>
              Enjoy safe and convenient online payments.
            </p>
          </div>

          <div className="service-card">
            <h2>🎧</h2>
            <h3>Customer Support</h3>
            <p>
              We are always ready to help our customers.
            </p>
          </div>

        </div>

      </section>


      
      <section className="contact-section" id="contact">

        <h1>Contact Us</h1>

        <p>
          Have any questions? Get in touch with us.
        </p>

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert('Thank you! Your message has been submitted.');
            e.target.reset();
          }}
        >

          <input
            type="text"
            placeholder="Enter Your Name"
            required
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            required
          />

          <input
            type="text"
            placeholder="Enter Subject"
            required
          />

          <textarea
            placeholder="Enter Your Message"
            rows="5"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </section>


     
      <section className="offer">

        <h2>Special Shopping Offer!</h2>

        <p>
          Get up to 50% OFF on selected products.
        </p>

        <button onClick={() => navigate('/products')}>
          Explore Now
        </button>

      </section>


     
    </>
  );
};

export default Main;
