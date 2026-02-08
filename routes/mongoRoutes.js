const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/NoSQLcontroller");

router.post("/products", ctrl.createProduct);
router.get("/products", ctrl.getProducts);
router.get("/products/:id", ctrl.getProductById);
router.put("/products/:id", ctrl.updateProduct);
router.delete("/products/:id", ctrl.deleteProduct);

module.exports = router;
