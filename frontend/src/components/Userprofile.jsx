
import React, { useState } from 'react';
import {useNavigate} from 'react-router-dom'
import { FaUserEdit,FaTimes } from 'react-icons/fa';
import "../style/userprofile.css"
const Userprofile = () => {

  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem("user") || "{}" );
        
   
  return (
    <div className="ug">
 <div className="userprofile">       
      <div className="user-header">
        <FaTimes onClick={()=>navigate('/')} />
        <h2>User Profile</h2><hr />
         
      </div>
   


      <div className="user-profile">

        <div className="profile-img">
          <img src={user.image ||'https://cdn-icons-png.flaticon.com/512/149/149071.png'} alt="Profile" />
        </div>
       
        
      </div>


      <div className='user-content'>
        <div className="user-group">
          <label>Full Name:  {user.name} </label>
          <label>Email Address:  {user.email} </label>
          <label>Phone: {user.phone} </label>
        </div>
      </div>

    </div>
    </div>
   

  );
};

export default Userprofile;
