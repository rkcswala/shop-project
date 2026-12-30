
import React from 'react';
import '../style/Cart.css';

import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';

import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

import { Totalamount } from '../redux/amountSlice';
import {addproduct} from '../redux/productSlice';

import {
  increase,
  decrease,
  deleteitem
} from '../redux/cartSlice';


const Cart = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
 

  // Calculate subtotal
  const subtotal = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const delivery = cart.length > 0 ? 99 : 0;

  const total = subtotal + delivery;

 
  const paymentbtn = () => {
    dispatch(Totalamount(total));
    navigate('/order');
    dispatch(addproduct(cart))
   
  };

  return (

    <div className="cart-container">

      <h1>Shopping Cart</h1>

      <div className="cart-content">

        <div className="cart-products">

          {cart.length === 0 ? (

            <div className="emptycart">

              <h2>Your Cart is Empty!</h2>

              <button onClick={() => navigate('/home')}>
                Go to products
              </button>

            </div>

          ) : (

            cart.map((item) => (

              <div className="cart-card" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-details">

                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>

                </div>

               
                <button
                  className="delete-btn"
                  onClick={() => dispatch(increase(item._id))}
                >
                  <FaPlus />
                </button>

               
                <button
                  className="delete-btn"
                  onClick={() => dispatch(decrease(item._id))}
                  disabled={item.quantity <= 1}
                >
                  <FaMinus />
                </button>

               
                <button
                  className="delete-btn"
                  onClick={() => dispatch(deleteitem(item._id))}
                >
                  <FaTrash />
                </button>

              </div>

            ))

          )}

        </div>

      
        <div className="cart-summary">

          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>₹{delivery}</span>
          </div>

          <hr />

          <div className="summary-row total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            className="checkout-btn"
            disabled={cart.length === 0}
            onClick={paymentbtn}
          >
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>

  );

};

export default Cart;
