const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { auth, adminOnly } = require("../middleware/auth");

router.get("/", productController.listProducts);
router.get("/:id", productController.getProduct);

// admin routes
router.post("/", auth, adminOnly, productController.createProduct);
router.put("/:id", auth, adminOnly, productController.updateProduct);
router.delete("/:id", auth, adminOnly, productController.deleteProduct);

module.exports = router;
