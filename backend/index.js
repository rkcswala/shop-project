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
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: [
    "https://shop-project-black.vercel.app/",
    "https://shop-project-g5z6.vercel.app/"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


app.get('/', (req, res) => {
  res.send(`

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>RK Saini - Server Status</title>

    <style>

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #101820, #243b55);
        }

        .welcome-card {
            width: 350px;
            max-width: 90%;
            padding: 35px 25px;
            text-align: center;
            background: linear-gradient(135deg, #ffffff, #e8f0ff);
            border-radius: 20px;
            box-shadow: 0 10px 35px rgba(0,0,0,0.3);
            transition: 0.3s;
        }

        .welcome-card:hover {
            transform: translateY(-8px);
        }

        .profile-img {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            object-fit: cover;
            border: 4px solid #2878ff;
            margin-bottom: 15px;
        }

        .welcome-card h2 {
            color: #222;
            margin-bottom: 15px;
        }

        .welcome-card p {
            color: #555;
            margin-bottom: 15px;
        }

        .server-status {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: #d9fbe5;
            color: #07853a;
            padding: 12px 20px;
            border-radius: 30px;
            margin: 15px 0;
            font-weight: bold;
        }

        .active-dot {
            width: 11px;
            height: 11px;
            background: #08b84a;
            border-radius: 50%;
            box-shadow: 0 0 10px #08b84a;
        }

        .welcome-card h3 {
            color: #2878ff;
            margin: 15px 0;
        }

        .footer-text {
            font-weight: bold;
        }

    </style>

</head>

<body>

    <div class="welcome-card">

        <img
            src="/rksaini.png"
            alt="RK Saini"
            class="profile-img"
        />

        <h2> Welcome, RK Saini Ji! ❤️</h2>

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

  `);
});

const db = async (req,res) => {
    try {
         DBconnection()

    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


app.use('/api', userRoute)
app.use('/api', productRoute)
app.use('/api', contactRoute)
app.use('/api', orderRoute)
app.use('/api', adminRoute)


const port = process.env.PORT || 5100;

app.listen(port, () => {
  console.log(`server is running on port ${port} 👍`);
 db()
})





