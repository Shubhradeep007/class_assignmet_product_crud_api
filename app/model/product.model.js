const mongoose = require("mongoose");
const schema = mongoose.Schema;

const productSchema = schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: String,
  inStock: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

const ProductModel = mongoose.model("Product", productSchema);
module.exports = ProductModel;
