
import React, { useState } from "react";
import '../component/addproduct.css'
import serverapi from "../serverapi";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: null
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleImage = (e) => {
    setProduct({
      ...product,
      image: e.target.files[0]
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append("name", product.name);
    formData.append("price", product.price);
    formData.append("category", product.category);
    formData.append("description", product.description);
    formData.append("image", product.image);

    const response = await fetch(`${serverapi}addproduct`, {
      method: "POST",
      body: formData
    });

    const result = await response.json();
    console.log("Response",result);
    

    if (!response.ok) {
      throw new Error(result.message || "Product not added");
     
    }

    alert(result.message || "Product added successfully");

    setProduct({
      name: "",
      price: "",
      category: "",
      description: "",
      image: ""
    });

    navigate("/");

  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};

  return (
    <div className="add-product-page">

      <h2>Add New Product</h2>

      <form onSubmit={handleSubmit}>

        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <label>Product Price</label>
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Shoes">Shoes</option>
          <option value="Bag">Bag</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          required
        />

        <label>Product Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          required
        />
        <div className="adbtn">
          <button type="submit">Add Product</button>

          <button
            type="button"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>

        </div>


      </form>
    </div>
  );
};

export default AddProduct;
