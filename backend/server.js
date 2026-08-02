
import express from "express";
import dotenv from "dotenv";
import connectDB from './config/config.js'
import routerpost from "./routers/routerpost.js";
import productRoutes from "./routers/productRoutes.js";
import orderRoutes from "./routers/orderRoutes.js";
import paymentRoutes from "./routers/paymentRoutes.js";

import cors from "cors";
dotenv.config();


// Connect to MongoDB
connectDB();
const app = express();

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});


app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use("/api/v1/user", routerpost);
app.use("/api/v1/order", orderRoutes);
// import productRoutes from "./routers/productRoutes.js";

app.use("/api/v1/product", productRoutes);
console.log("✅ productRoutes imported");





app.use("/api/v1/payment", paymentRoutes);
console.log("✅ paymentRoutes imported");



// Middleware


// Test Route
app.get("/", (req, res) => {
  res.send("MERN Backend is Running...");
});

const PORT = process.env.PORT || 5000;
console.log("PORT:", PORT);

app.get("/hello-gpt", (req, res) => {
  res.send("Hello GPT");
});


app.get("/gpt-check-2026", (req, res) => {
  res.send("THIS IS MY CURRENT SERVER");
});


app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

