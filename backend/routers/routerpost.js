import express from "express";
import { register, verifyemail , generateOTP , verifyOTP} from "../controllers/usercontroller.js";

const routerpost = express.Router();

routerpost.post("/register", register);

routerpost.post("/verifyemail", verifyemail);
routerpost.post("/generateOTP", generateOTP);
routerpost.post("/verifyOTP",verifyOTP);

// routerpost.get("/test", (req, res) => {
//     res.send("router is working");
// });

export default routerpost;
