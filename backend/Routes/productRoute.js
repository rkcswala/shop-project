import express from 'express'
import { getproduct,postproduct,deleteproduct,updateproduct } from '../controller/productcontroller.js'
import upload from "../middleware/upload.js"
const router = express.Router()

router.post("/addproduct",upload.single("image"),postproduct)
router.get("/getproduct",getproduct)
router.delete('/deleteproduct/:id',deleteproduct)
router.put('/updateproduct/:id',upload.single("image"),updateproduct)


export default router