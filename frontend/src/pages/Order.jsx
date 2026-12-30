
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import serverapi from '../serverApi.js';

const Order = ()=> {

  const pay = useSelector((state) => state.amount);
  const cart = useSelector((state) => state.cart);


  const user = JSON.parse(localStorage.getItem("user"))
 

  const navigate = useNavigate();
  
  
  

  const [payment, setPayment] = useState('COD');

  const [formdata, setFormdata] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    });
  };

 const placeorder = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

   
    if (!user || !user._id) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    
    if (!cart || cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderData = {
      userId: user._id,

      customer: {
        name: formdata.name,
        phone: formdata.phone
      },

      products: cart.map((item) => ({
        productId: item._id,
        name: item.name,
        price: Number(item.price),
        quantity: item.quantity || 1,
        image: item.image || ""
      })),

      address: formdata.address,
      city: formdata.city,
      pincode: formdata.pincode,

      totalAmount: Number(pay),
      paymentMethod: payment
    };

    console.log("Order Data:", orderData);

    const response = await fetch(`${serverapi}orderpost`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    const result = await response.json();

    console.log("API Response:", result);

    if (!response.ok) {
      alert(result.message || "Order failed");
      return;
    }

    alert("Order placed successfully!");

    setFormdata({
      name: "",
      phone: "",
      address: "",
      city: "",
      pincode: ""
    });

    setPayment("COD");

    navigate("/");

  } catch (error) {
    console.log("Order Error:", error);
    alert(error.message || "Something went wrong!");

  } finally {
    setLoading(false);
  }
};

  return (
    <div className="payment-page">

      <h1>Checkout</h1>
      <p>Complete your order</p>

      <div className="payment-container">

        <form onSubmit={placeorder}>

          <div className="payment-left">

            <h2>Delivery Information</h2>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formdata.name}
              onChange={handleChange}
              required
            />


            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formdata.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="address"
              placeholder="Full Address"
              value={formdata.address}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={formdata.city}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pin Code"
              value={formdata.pincode}
              onChange={handleChange}
              required
            />

          </div>

          <div className="payment-left">

            <h2>Select Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                value="COD"
                checked={payment === 'COD'}
                onChange={(e) => setPayment(e.target.value)}
              />
              Cash On Delivery
            </label>

            <label className="payment-option">
              <input
                type="radio"
                value="UPI"
                checked={payment === 'UPI'}
                onChange={(e) => setPayment(e.target.value)}
              />
              UPI Payment
            </label>

            <label className="payment-option">
              <input
                type="radio"
                value="Card"
                checked={payment === 'Card'}
                onChange={(e) => setPayment(e.target.value)}
              />
              Credit / Debit Card
            </label>

           

            <button
              type="submit"
              className="place-order"
              
            >
              {loading ? "Placing Order..." : `Place Order ₹ ${pay}`}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Order;
