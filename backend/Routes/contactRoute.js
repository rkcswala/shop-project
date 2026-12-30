import express from 'express'

import { postmessage,getmessage,deletemessage } from '../controller/contactcontroller.js'


const router = express.Router()

router.post('/postmessage',postmessage)
router.get('/getmessage',getmessage)
router.delete('/deletemessage/:id',deletemessage)



export default router