const validateProduct = require("../middleware/productValidation");
const express = require("express");

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductStatistics
} = require("../controllers/productController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", getProducts);
router.get("/statistics", getProductStatistics);
router.get("/:id", getProductById);

// Protected routes
router.post("/", protect, validateProduct, createProduct);
router.put("/:id", protect, validateProduct, updateProduct);
router.delete("/:id", protect, deleteProduct);

module.exports = router;