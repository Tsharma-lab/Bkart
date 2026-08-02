
// // import express from "express";
// // import { createRazorpayOrder } from "../controllers/paymentController.fixed.js";

// // console.log("✅ Payment Routes Loaded");

// // const router = express.Router();

// // router.get("/test", (req, res) => {
// //     res.send("Payment Route Working");
// // });

// // router.post("/create-order", createRazorpayOrder);

// // export default router;

// import express from "express";

// console.log("✅ Payment Routes Loaded");

// const router = express.Router();

// router.post("/create-order", (req, res) => {
//     console.log("🔥 CREATE ORDER HIT");
//     console.log(req.body);

//     res.json({
//         success: true,
//         message: "Route Working"
//     });
// });

// router.get("/test", (req, res) => {
//     res.send("Payment Route Working");
// });

// export default router;

import express from "express";

console.log("✅ Payment Routes Loaded");

const router = express.Router();

router.get("/test", (req, res) => {
    res.send("TEST WORKING");
});

router.post("/create-order", (req, res) => {
    console.log("🔥 CREATE ORDER HIT");
    console.log(req.body);

    res.json({
        success: true,
        message: "POST route works"
    });
});

export default router;