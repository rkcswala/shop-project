
import React, { useEffect, useState } from "react";
import "../component/addproduct.css";
import serverapi from "../serverapi";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: ""
  });




  const getProduct = async () => {
    try {
      const response = await fetch(`${serverapi}getproduct`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      const data = result.products.find(
        (item) => item._id === id
      );

      if (!data) {
        alert("Product not found");
        navigate("/");
        return;
      }

      setProduct({
        name: data.name || "",
        price: data.price || "",
        category: data.category || "",
        description: data.description || "",
        image: null
      });

     
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);


  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };


  const handleImage = (e) => {
    setProduct({
      ...product,
      image: e.target.files[0] || null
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


      if (product.image) {
        formData.append("image", product.image);
      }

      const response = await fetch(
        `${serverapi}updateproduct/${id}`,
        {
          method: "PUT",
          body: formData
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      alert(result.message || "Product updated successfully");

      navigate("/");

    } catch (error) {
      console.log("Update Error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="add-product-page">

      <h2>Edit Product</h2>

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

        <label>Choose New Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        <div className="adbtn">

          <button type="submit">
            Update Product
          </button>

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

export default EditProduct;
