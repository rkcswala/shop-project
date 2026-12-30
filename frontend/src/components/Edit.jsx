
import React, { useEffect, useState } from 'react';

import {
  FaArrowLeft,
  FaCamera,
  FaUserEdit
} from 'react-icons/fa';

import { useNavigate, useParams } from 'react-router-dom';
import serverapi from '../serverApi.js';
import "../style/edit.css";

const Edit = () => {

  const navigate = useNavigate();
  const { id } = useParams();

  const [formdata, setFormdata] = useState({
    name: '',
    phone: '',
    address: '',
    image: null
  });

  const [image, setImage] = useState(
    'https://cdn-icons-png.flaticon.com/512/149/149071.png'
  );

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormdata((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Handle image
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));

      setFormdata((prev) => ({
        ...prev,
        image: file
      }));
    }
  };

  // Get single user
  const getuser = async () => {
    try {

      const storedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      const userId = id || storedUser._id || storedUser.id;

      if (!userId) {
        alert("User ID not found!");
        navigate("/login");
        return;
      }

      const response = await fetch(
        `${serverapi}getsingleuser/${userId}`
      );

      const result = await response.json();

      if (response.ok) {

        const userData =
          result.singleuser || result.user || result;

        setFormdata({
          name: userData.name || '',
          phone: userData.phone || '',
          address: userData.address || '',
          image: null
        });

        setImage(
          userData.image ||
          'https://cdn-icons-png.flaticon.com/512/149/149071.png'
        );

      } else {
        alert(result.message || "User not found");
      }

    } catch (error) {
      console.log("Get User Error:", error);
    }
  };

  useEffect(() => {
    getuser();
  }, [id]);

  // Update user
  const updateuser = async (e) => {

    e.preventDefault();

    const storedUser = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const userId = id || storedUser._id || storedUser.id;

    if (!userId) {
      alert("User ID not found!");
      return;
    }

    setLoading(true);

    try {

      // Create FormData
      const data = new FormData();

      data.append("name", formdata.name);
      data.append("phone", formdata.phone);
      data.append("address", formdata.address);

      if (formdata.image instanceof File) {
        data.append("image", formdata.image);
      }

      const response = await fetch(
        `${serverapi}updateuser/${userId}`,
        {
          method: "PUT",
          body: data
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {

        const updatedUser = {
          ...storedUser,
          ...result.updateuser
        };

        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );

        alert("User updated successfully!");

        navigate("/userprofile");

      } else {
        alert(result.message || "Update failed");
      }

    } catch (error) {

      console.log("Update Error:", error);
      alert("Something went wrong!");

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="edit-page">

      <div className="edit-header">

        <FaArrowLeft
          onClick={() => navigate("/userprofile")}
        />

        <h2>Edit Profile</h2>

      </div>

      <div className="edit-profile">

        <div className="profile-img">

          <img src={image} alt="Profile" />

          <label htmlFor="image">
            <FaCamera />
          </label>

          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={handleImage}
            hidden
          />

        </div>

        <h3>{formdata.name}</h3>

        <hr />

      </div>

      <form className="edit-form" onSubmit={updateuser}>

        <div className="form-content">

          <div className="form-group">

            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              value={formdata.phone}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Address</label>

            <input
              type="text"
              name="address"
              value={formdata.address}
              onChange={handleChange}
            />

          </div>

          <button
            type="submit"
            className="save-btn"
            disabled={loading}
          >

            <FaUserEdit />

            {loading ? "Updating..." : "Save Changes"}

          </button>

        </div>

      </form>

    </div>

  );

};

export default Edit;
