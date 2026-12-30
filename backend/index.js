import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import cors from 'cors'

import DBconnection from './config/db.js'
import userRoute from './Routes/userRoute.js'
import productRoute from './Routes/productRoute.js'
import contactRoute from './Routes/contactRoute.js'
import orderRoute from './Routes/orderRoute.js'
import adminRoute from './Routes/adminRoute.js'

const app = express()
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RK Saini - Server Status</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="welcome-card">

        <img
            src="/rksaini.png"
            alt="RK Saini"
            class="profile-img"
        />

        <h2>Welcome, RK Sain Ji! 👋</h2>

        <p>Your server is started successfully 🚀</p>

        <div class="server-status">
            <span class="active-dot"></span>
            Server is Running
        </div>

        <h3>Keep Coding! 💻🔥</h3>

        <p class="footer-text">
            Have a Great Day! 😊
        </p>

    </div>

</body>
</html>

    `)
})


app.use('/api', userRoute)
app.use('/api', productRoute)
app.use('/api', contactRoute)
app.use('/api', orderRoute)
app.use('/api', adminRoute)


const port = process.env.PORT || 5100;

app.listen(port, () => {
  console.log(`server is running on port ${port} 👍`);
  DBconnection()

})





