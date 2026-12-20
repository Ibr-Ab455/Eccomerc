import express from "express";
import { createProduct, getAllProducts, getOneProduct, updateProducts } from "../controller/products.controller.js";


const router = express.Router();

router.post("/create", createProduct);
router.get("/", getAllProducts);
router.get("/:id", getOneProduct);
router.put("/:id", updateProducts)

export default router;