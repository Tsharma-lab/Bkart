import express from "express";

import {

createOrder,
getSingleOrder,
getAllOrders,
updateOrderStatus,

} from "../controllers/orderController.js";
console.log("✅ Order Routes Loaded");

const router = express.Router();

router.post("/create", createOrder);

router.get("/all", getAllOrders);

router.get("/test", (req, res) => {
  res.send("Order Route Working");
});

router.get("/:id", getSingleOrder);

router.put("/update/:id", updateOrderStatus);

export default router;