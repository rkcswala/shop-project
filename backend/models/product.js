
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  image: {
    type: String,
    default: ""
  },

  category: {
    type: String,
    required: true,
    enum: ["Men", "Women", "Shoes", "Bags"]
  },

  description: {
    type: String,
    default: ""
  }

}, { timestamps: true });

const product = mongoose.model("Product", productSchema);

export default product;
