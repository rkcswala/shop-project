import mongoose  from 'mongoose'

const userSchema = new mongoose.Schema({
  name:{
    type : String,
    resquired:true
  },

  email:{
    type : String,
    resquired:true
  },

  password:{
    type : String,
    resquired:true
  },

phone:{
    type : String,
    default:""
  },
  address:{
    type : String,
    default:""
  },
  image:{
    type : String,
    default: 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
  },
  
},{timestamps:true})

const user = mongoose.model('user',userSchema)
export default user;