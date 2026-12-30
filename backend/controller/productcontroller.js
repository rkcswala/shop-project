import Product from "../models/product.js";
import cloudinary from "../middleware/cloudinary.js";

export const postproduct = async (req, res) => {
  try {
    const { name, price, category, description } = req.body;

    let image = "";

    
    if (req.file) {
      const result = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
        {
          folder: "mystore"
        }
      );

      image = result.secure_url;
    }

    // Save product in MongoDB
    const product = await Product.create({
      name,
      price,
      category,
      description,
      image
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getproduct = async (req, res) => {
  try {

    const products = await Product.find();

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Products not found 😥"
      });
    }

    res.status(200).json({
      success: true,
      message: "Products fetched successfully 👌",
      total: products.length,
      products
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const deleteproduct = async (req,res) => {
  try {
    const {id} = req.params;
    const deldata = await Product.findByIdAndDelete(id);

    if(!deldata){
      return res.status(404).json({
        success:false,
        message:"prduct not found 😒"
      })
    }

    res.status(200).json({
      success:true,
      message:"product deleted 👍"
    })
  } catch (error) {
    res.status(500 ).json({
      success:false,
      message:error.message
    })
  }
}


export const updateproduct = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, price, category, description } = req.body || {};

    const productdata = {
      name,
      price,
      category,
      description
    };

    if (req.file) {
      productdata.image = req.file.filename;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: productdata },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};