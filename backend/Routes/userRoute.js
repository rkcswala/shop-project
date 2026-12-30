import express from 'express'
import { signup,login,getusers,deleteuser,edituser,getsingleuser } from '../controller/usercontroller.js'
import upload from '../middleware/upload.js'
const router = express.Router();

router.post('/sign',signup)
router.post('/login',login)
router.get('/user',getusers)
router.delete('/deleteuser/:id',deleteuser)
router.put('/updateuser/:id',upload.single("image"),edituser)
router.get("/getsingleuser/:id", getsingleuser);




export default  router;