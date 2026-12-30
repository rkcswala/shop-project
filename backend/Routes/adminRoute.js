import express from 'express'

import {adminLogin} from '../controller/admincontroller.js'



const router = express.Router()

router.post('/adminlogin',adminLogin)



export default router;