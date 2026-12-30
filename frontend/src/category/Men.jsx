
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style/Men.css';

import { useDispatch } from 'react-redux';
import { addtocart } from '../redux/cartSlice.js';
import serverapi from '../serverApi.js';

  
const Men = () => {

  const dispatch = useDispatch()
  const navigate = useNavigate();

  const [product, setproduct] = useState ([])

  const addcartbtn = (items)=>{
     dispatch(addtocart(items))
      navigate(`/Cart`)
    }

    const viewdetailsbtn = (id) => {
    navigate(`/Productdetails/${id}`)

  }

  const getproduct = async () => {
    try {
      const response = await fetch(`${serverapi}getproduct`)
      const result = await response.json()
    const data = result.products

    const mensproduct = data.filter((item)=>  item.category === "Men")
    
   setproduct(mensproduct)
   

    } catch (error) {
      console.log('error:', error);

    }
  }


  useEffect(() => {
    getproduct()
  }, [])

  return (
    <div className="men-page">
      <div className="men-products" id="men-products">

        {product.length > 0 ? (

          product.map((item) => (

            <div className="men-card" key={item._id}>
              <div className="men-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="men-info">
                <h3>{item.name}</h3>
                
                <div className="men-bottom">
                  <h4>₹{item.price}</h4>
                 <p onClick={() => viewdetailsbtn(item._id)} className='p1'>view details</p>
                  <button onClick={()=>addcartbtn(item)}>
                    Buy Now
                  </button>
                </div>

              </div>

            </div>

          ))

        ) : (

          <p className="no-products">No men's products available.</p>

        )}

      </div>

    </div>
  );
};

export default Men;
