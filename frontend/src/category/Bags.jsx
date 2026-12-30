
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style/Bag.css';
import serverapi from '../serverApi.js';

import { useDispatch } from 'react-redux';
import { addtocart } from '../redux/cartSlice.js';

  

const Bags = () => {

const dispatch = useDispatch()
  const navigate = useNavigate();
  const [product,setproduct] = useState([])

 const viewdetailsbtn = (id) => {
    navigate(`/Productdetails/${id}`)

  }

  const addcartbtn = (items)=>{
     dispatch(addtocart(items))
      navigate(`/Cart`)
    }

    const getproduct = async () => {
    try {
      const response = await fetch(`${serverapi}getproduct`)
      const result = await response.json()
    const data = result.products

    const bagsproduct = data.filter((item)=>  item.category === "Bags")
    
   setproduct(bagsproduct)
   

    } catch (error) {
      console.log('error:', error);

    }
  }


  useEffect(() => {
    getproduct()
  }, [])


  return (
    <div className="bag-page">

      <div className="bag-products" id="bag-products">

        {product.length > 0 ? (

          product.map((item) => (

            <div className="bag-card" key={item._id}>

              <div className="bag-image">

                <img src={item.image} alt={item.name} />

              </div>

              <div className="bag-info">

                <h3>{item.name}</h3>

                <div className="bag-bottom">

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

          <p className="bag-empty">
            No bags available right now.
          </p>

        )}

      </div>

    </div>
  );
};

export default Bags;
