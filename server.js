import express from "express";
import mongoose from "mongoose";
import Product from './models/Product.js';

const app = express();
app.use(express.json()); // for parsing application/json

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/januGiftShop", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log("MongoDB connected");
}).catch((err) => {
  console.error("MongoDB connection error:", err);
});

// Test route
app.get("/", (req, res) => {
  res.send("Server is ready");
});

// Products route
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products", error: err });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
