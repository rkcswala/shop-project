
import express from "express";

import {
  orderpost,
  getorders,
  getorderbyid,
  updateorder,
  deleteorder
} from "../controller/ordercontroller.js";

const router = express.Router();

router.post("/orderpost", orderpost);

router.get("/getorders", getorders);

router.get("/getorderbyid/:id", getorderbyid);

router.put("/updateorder/:id", updateorder);

router.delete("/deleteorder/:id", deleteorder);

export default router;
