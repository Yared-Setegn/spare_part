import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Product from "../models/Product.js";

const router = express.Router();

// ✅ Ensure uploads folder exists
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadPath = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

// ✅ Multer config
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadPath);
  },
  filename(req, file, cb) {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

// ✅ GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

// ✅ POST (add new product)
router.post("/", upload.single("image"), async (req, res) => {
  const { name, price, category } = req.body;
  const imageUrl = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : "";

  try {
    const product = new Product({ name, price, category, imageUrl });
    const saved = await product.save();
    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to save product" });
  }
});

// ✅ PUT (edit product)
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, price, category } = req.body;
    const updateData = { name, price, category };

    if (req.file) {
      updateData.imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) return res.status(404).json({ message: "Product not found" });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to update product" });
  }
});

// ✅ DELETE (remove product)
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.imageUrl) {
      const filename = product.imageUrl.split("/uploads/")[1];
      const filePath = path.join(uploadPath, filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to delete product" });
  }
});

export default router;
