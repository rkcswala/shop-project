import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import cors from 'cors'

import DBconnection from './config/db.js'
import  userRoute from './Routes/userRoute.js'
import productRoute from './Routes/productRoute.js'
import contactRoute from './Routes/contactRoute.js'
import orderRoute from './Routes/orderRoute.js'
import adminRoute from './Routes/adminRoute.js'

const app = express()
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/',(req,res)=>{
  res.send('server is running saini ji👍')
})


app.use('/api',userRoute)
app.use('/api',productRoute)
app.use('/api',contactRoute)
app.use('/api',orderRoute)
app.use('/api',adminRoute)


const port = process.env.PORT || 5100;

app.listen(port,()=>{
  console.log(`server is running on port ${port} 👍`);
  DBconnection()
  
})





