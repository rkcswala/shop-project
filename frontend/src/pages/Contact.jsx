
import React, { useState } from 'react';
import '../style/Contact.css';
import serverapi from '../serverApi.js';

const Contact =()=> {

  const [formdata, setFormdata] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();

   try {
    const response = await fetch(`${serverapi}postmessage`,{
      method:'POST',

      headers:{
        "Content-type":"application/json"
      },
      body:JSON.stringify(formdata)

    })
    const result = await response.json()
    if(!response.ok){
      alert(result.message)
      return
    }

    alert(result.message)
   } catch (error) {
     alert(error)
   }

    setFormdata({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    
    <div className="contact-page">

     
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          Have questions? We are always here to help you.
          Get in touch with our team.
        </p>
      </section>

     
      <section className="contact-info">
        <div className="info-card">
          <span>📍</span>
          <h3>Our Address</h3>
          <p>Jaipur, Rajasthan, India</p>
        </div>

        <div className="info-card">
          <span>📞</span>
          <h3>Phone Number</h3>
          <p>+91 9876543210</p>
        </div>

        <div className="info-card">
          <span>✉️</span>
          <h3>Email Address</h3>
          <p>store@example.com</p>
        </div>
      </section>

      
      <section className="contact-container">

        <div className="contact-left">
          <h2>Get In Touch</h2>

          <p>
            We would love to hear from you.
            Please fill out the form and our team
            will get back to you soon.
          </p>

          <h3>Follow Us</h3>

          <div className="social-links">
            <a href="https://facebook.com">Facebook</a>
            <a href="https://instagram.com">Instagram</a>
            <a href="https://twitter.com">Twitter</a>
          </div>
        </div>

        <div className="contact-form">
          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formdata.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formdata.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone"
              value={formdata.phone}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formdata.subject}
              onChange={handleChange}
              required
            />

            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={formdata.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Message
            </button>

          </form>
        </div>

      </section>

      {/* Map Section */}
      <section className="map-section">
        <h2>Find Our Store</h2>

        <iframe
          title="Store Location"
          src="https://www.google.com/maps?q=Jaipur,Rajasthan,India&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        ></iframe>
      </section>

    </div>
  );
}


export default Contact;