
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style/Shoes.css';
import serverapi from '../serverApi.js';

import { useDispatch } from 'react-redux';
import { addtocart } from '../redux/cartSlice.js';

 
const Shoes = () => {

const [product ,setproduct] = useState([])

  const dispatch = useDispatch()
  const navigate = useNavigate();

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

    const shoesproduct = data.filter((item)=>  item.category === "Shoes")
    
   setproduct(shoesproduct)
   

    } catch (error) {
      console.log('error:', error);

    }
  }


  useEffect(() => {
    getproduct()
  }, [])


  return (
    <div className="shoes-page">

      <div className="shoes-products" id="shoes-products">

        {product.length > 0 ? (

          product.map((item) => (

            <div className="shoes-card" key={item._id}>

              <div className="shoes-image">

                <img src={item.image} alt={item.name} />


               </div>

              <div className="shoes-info">

                <h3>{item.name}</h3>

                <div className="shoes-bottom">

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

          <p className="shoes-empty">
            No shoes available right now.
          </p>

        )}

      </div>

    </div>
  );
};

export default Shoes;
