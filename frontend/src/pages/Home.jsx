
import React, { useEffect, useState } from 'react';
import '../style/Home.css';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addtocart } from '../redux/cartSlice.js';
import serverapi from '../serverApi.js'

function Home() {

  const navigate = useNavigate()
  const dispatch = useDispatch()


  const viewdetailsbtn = (id) => {
    navigate(`/Productdetails/${id}`)

  }

  const addcartbtn = (items) => {
    dispatch(addtocart(items))
    navigate(`/Cart`)
  }



  const [data, setdata] = useState([])

  const getproduct = async () => {
    try {
      const response = await fetch(`${serverapi}getproduct`)
      const result = await response.json()
    const data = result.products
   
     setdata(data)


    } catch (error) {
      console.log('error:', error);

    }
  }


  useEffect(() => {
    getproduct()
  }, [])


  return (
    <>


      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Style</h1>
          <p>
            Shop the latest trends and get your
            favourite products at amazing prices.
          </p>
          <button onClick={() => window.location.href = '#product'}>
            Shop Now
          </button>
        </div>
      </section>


      <section className="categories" >
        <h2>Shop By Category</h2>

        <div className="category-list">
          <div className="category-card" onClick={() => navigate('/men')}>
            <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300" alt="Men" />
            <h3>Men</h3>
          </div>

          <div className="category-card" onClick={() => navigate('/women')}>
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300" alt="Women" />
            <h3>Women</h3>
          </div>

          <div className="category-card" onClick={() => navigate('/shoes')}>
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" alt="Shoes" />
            <h3>Shoes</h3>
          </div>

          <div className="category-card" onClick={() => navigate('/bags')}>
            <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300" alt="Bags" />
            <h3>Bags</h3>
          </div>
        </div>
      </section>


      <section className="products" id='product'>
        <h2>Featured Products</h2>

        <div className="product-list">
          {data.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className='viewdetails' >
                <h3>{item.name}</h3>
                <p onClick={() => viewdetailsbtn(item._id)}>View Details</p>
              </div>
             
              <h4>₹{item.price}</h4>

              <button onClick={() => addcartbtn(item)}>
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </section>


      <section className="offer">
        <h2>Special Shopping Offer!</h2>
        <p>Get up to 50% OFF on selected products.</p>
        <button onClick={() => window.location.href = '/'}>
          Explore Now
        </button>
      </section>


    </>
  );
}

export default Home;
