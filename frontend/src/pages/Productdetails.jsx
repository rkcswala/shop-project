
import React, { useEffect, useState } from 'react';
import '../style/Productdetails.css';
import serverapi from '../serverApi.js';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux'
import { addtocart } from '../redux/cartSlice.js'

const Productdetails = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch()
  const { id } = useParams()


  const [items, setitems] = useState('')

 


  const addcartbtn = () => {
    dispatch(addtocart(items))
    navigate(`/Cart`)
  }

  const getproduct = async () => {
    try {
      const response = await fetch(`${serverapi}getproduct`)
      const result = await response.json()
      
      const product = result.products || [];
      
      const selectproduct = product.find((item)=> String(item._id) === String(id))

       setitems(selectproduct || null)


      


    } catch (error) {
      console.log('error:', error);

    }
  }


  useEffect(() => {
    getproduct()
  }, [id])

  
  
  return (
  
    <div className="product-page">
      
          <div className="product-image">
            <img src={items.image} alt={items.name} />
          </div>

          <div className="product-info">

            <p className="category">{items.category}</p>

            <h1>{items.name}</h1>

            <div className="rating">
             
              <span>{items.rating}</span>
              <span>({items.reviews} Reviews)</span>
            </div>

            <div className="product-price">
              <h2>₹{items.price}</h2>
              <del>₹{items.oldPrice}</del>
              <span>40% OFF</span>
            </div>

            <p className="description">
              {items.description}
            </p>

            <hr />

            <div className="product-buttons">

              <button className="add-cart" onClick={() => addcartbtn()}>
                Add To Cart
              </button>

              <button className="buy-now" onClick={() => buyNow(items._id)}>
                Buy Now
              </button>

             
            </div>

            <div className="product-extra">
              <p>✓ Free Delivery on orders above ₹999</p>
              <p>✓ Easy 7 Days Return Policy</p>
              <p>✓ 100% Quality Guaranteed</p>
            </div>

          </div>



    </div>
  );
}


export default Productdetails