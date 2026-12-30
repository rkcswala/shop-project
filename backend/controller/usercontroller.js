import user from "../models/user.js";
import bcrypt from 'bcrypt'
import cloudinary from '../middleware/cloudinary.js'

export const signup = async (req, res) => {
  try {
    const { name, email, password} = req.body;

    const existuser  = await user.findOne({email});
    if(existuser){
      return res.status(400).json({
        message:'User Already Registerd 😒'
      })
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const userdata = await user.create({
      name,
      email,
      password:hashpassword,
      
    })

    res.status(200).json({
      success: true,
      message: 'User Signup successfully 👍',
      userdata

    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}




export const login = async(req,res)=>{
  try {
    const {email,password} = req.body;

    if(!email || !password){
      return res.status(400).json({
        message: 'All fields are required 👋'
      })
    }
  const existUser = await user.findOne({email});

  if(!existUser){
    return res.status(404).json({
      message: 'User not found 👍'
    })
  }

  const ismatch = await bcrypt.compare(
    password,
    existUser.password
  )
   
  if(!ismatch){
    return res.status(400).json({
      message:'Invalid email and password 😥'
    })
  }

  res.status(200).json({
    success:true,
    message:"Login successful. ❤️",
   
   existUser
  })
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message:error.message
    })
  }
}


export const getusers = async (req,res)=>{
  try {
    const userdata = await user.find();
    if(!userdata){
      return res.status(400).json({
        success: false,
        message:"Data not found 😥"
      })
    }

    res.status(200).json({
      success:true,
      message:"data fetch successful 👍",
      userdata
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}



export const deleteuser = async (req,res) => {
  try {
    const {id} = req.params

   const deldata = await user.findByIdAndDelete(id);

   if(!deldata){
    return res.status(400).json({
      success:false,
      message:"User not found 😥"
    })
   }

   res.status(200).json({
    success: true,
    message:"User Deleted .👍"
   })
  } catch (error) {
    res.status(500).json({
      success: false,
      message:error.message

    })
  }
}



export const edituser = async (req, res) => {
  try {
    const { id } = req.params;
    const { phone, address } = req.body;

    const userdata = {
      phone,
      address
    };

   
    if (req.file) {
      const result = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
        {
          folder: "mystore"
        }
      );

      userdata.image = result.secure_url;
    }

    // Update user
    const updateuser = await user.findByIdAndUpdate(
      id,
      userdata,
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!updateuser) {
      return res.status(404).json({
        success: false,
        message: "User not found 😥"
      });
    }

    res.status(200).json({
      success: true,
      message: "Details updated successfully 👍",
      updateuser
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getsingleuser = async (req, res) => {
  try {
    const singleuser = await user.findById(req.params.id);

    if (!singleuser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      singleuser
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};