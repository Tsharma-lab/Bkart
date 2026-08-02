
import Product from "../usermodules/productmodel.js";
import cloudinary from "../config/cloudinary.js";

export const createProduct = async (req, res) => {
    try {
        const { name, description, brand, category, price, stock, images } = req.body;
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'image is required',
            });
        }
        const result = await cloudinary.uploader.upload(req.file.path, {
            folder:'products',
        });
        const product = await Product.create({
            name,
            description,
            brand,
            category,
            price,
            stock,
            images:[{
                url:result.secure_url,
                public_id: result.public_id,

            },
            ],

        });
        return res.status(200).json({
            success : true,
            message:'product created successfully',
        });

    }
    catch (error) {
        console.log(error);
         return res.status(500).json({
            success :false,
            message:error.message,
            
            
        });


    }

};

export const updateProduct= async(req,res)=>{
    try {
        const{id} =req.params;
        const product= await product.findbyId(id);
        if(!product){
            return res.status(404).json({
                success:false,
                message:'product not find',

            });
        }
        if(req.file){
            if(req.file.length>0){
                await cloudinary.uploader.destroy(req.file.images[0].public_id);

            }

        }
        const result= await cloudinary.uploader.upload(req.file.path,{
            folder: 'products',
        });

        req.body.images=[{
            url: result.secure_url,
            public_id: result.public_id,
        },];

        const Product = product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
     res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
        
    } 
    catch (error) 
    {
        res.status(500).json
        ({
            success: false,
            message: '',
        });
    }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (product.images.length > 0) {
      await cloudinary.uploader.destroy(product.images[0].public_id);
    }

    await Product.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const {
      brand,
      category,
      search,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 8,
    } = req.query;

    const filter = {};

    if (brand) {
      filter.brand = brand;
    }

    if (category) {
      filter.category = category;
    }

    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    let sortOption = {};

    if (sort === "price_asc") {
      sortOption.price = 1;
    } else if (sort === "price_desc") {
      sortOption.price = -1;
    } else if (sort === "newest") {
      sortOption.createdAt = -1;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    const totalProducts = await Product.countDocuments(filter);

    res.status(200).json({
      success: true,
      totalProducts,
      currentPage: Number(page),
      totalPages: Math.ceil(totalProducts / Number(limit)),
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getProductById = async (req, res) => {
    try {

        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            product
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};