
import express from "express";

import upload from "../middleware/multer.js";
console.log("✅ Inside productRoutes.js");
import {
    createProduct,
    updateProduct,
    deleteProduct,
    getAllProducts,
    getProductById,
} from "../controllers/productcontrollers.js";

const router = express.Router();

router.post(
    "/create",
    upload.single("image"),
    createProduct
);


// router.post("/create", (req, res) => {
//     res.json({
//         success: true,
//         message: "Create route reached"
//     });
// });


// Get All Products
router.get(
    "/all",
    getAllProducts
);

// Get Single Product
router.get(
    "/:id",
    getProductById
);

// Update Product
router.put(
    "/update/:id",
    upload.single("image"),
    updateProduct
);

// Delete Product
router.delete(
    "/delete/:id",
    deleteProduct
);
router.get("/", (req, res) => {
    res.send("Product Route Root Working");
});

export default router;