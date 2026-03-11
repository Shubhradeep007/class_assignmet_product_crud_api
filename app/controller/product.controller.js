const ProductModel = require("../model/product.model");

class productController {
  async createProduct(req, res) {
    try {
      const {name, description, price, category, inStock } = req.body;
      const data = new ProductModel({ name, description, price, category, inStock });

      const productData = await data.save();

      return res.status(201).json({
        success: true,
        message: "Product created!",
        data: productData,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getAllProducts(req, res) {
    try {
      const products = await ProductModel.find();
      
      return res.status(200).json({
        success: true,
        message: "Product list",
        total: products.length,
        data: products,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getProductById(req, res) {
    try {
      const id = req.params.id;
      const product = await ProductModel.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Product Details",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateProduct(req, res) {
    try {
      const id = req.params.id;
      const product = await ProductModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Product updated",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      const product = await ProductModel.findByIdAndDelete(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Product deleted!",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  
}

module.exports = new productController();
