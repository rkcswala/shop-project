
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style/Women.css';
import serverapi from '../serverApi.js';

import { useDispatch } from 'react-redux';
import { addtocart } from '../redux/cartSlice.js';

  
const Women = () => {
  
const dispatch = useDispatch()
  const navigate = useNavigate();
 const [product, setproduct] = useState([])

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

    const womenproduct = data.filter((item)=>  item.category === "Women")
    
   setproduct(womenproduct)
   

    } catch (error) {
      console.log('error:', error);

    }
  }


  useEffect(() => {
    getproduct()
  }, [])


  return (
    <div className="women-page">

      <div className="women-products" id="women-products">

        {product.length > 0 ? (

          product.map((item) => (

            <div className="women-card" key={item._id}>

              <div className="women-image">

                <img src={item.image} alt={item.name} />

              </div>

              <div className="women-info">

                <h3>{item.name}</h3>
                <div className="women-bottom">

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

          <p className="women-no-products">
            No women's products available.
          </p>

        )}

      </div>

    </div>
  );
};

export default Women;
