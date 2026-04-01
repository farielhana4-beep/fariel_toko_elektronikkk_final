import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";
import upload from "./utils/upload.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// biar folder uploads bisa diakses browser
app.use("/uploads", express.static("uploads"));

/* ================================
   TEST ROUTE
================================ */
app.get("/", (req, res) => {
  res.json({ message: "API toko elektronik jalan 🚀" });
});

app.get("/db-test", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json(result.rows[0]);
});

/* ================================
   CREATE PRODUCT + UPLOAD GAMBAR
================================ */
app.post("/products", upload.single("image"), async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const { name, price, stock, category_id } = req.body;

    // cek file upload
    const image = req.file ? req.file.filename : null;

    const result = await pool.query(
      `INSERT INTO products (name, price, stock, category_id, image)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [
        name,
        parseInt(price),
        parseInt(stock),
        parseInt(category_id),
        image,
      ]
    );

    res.status(201).json({
      message: "Produk berhasil ditambahkan",
      data: result.rows[0],
    });
  } catch (err) {
    console.log("ERROR DETAIL:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/* ================================
   START SERVER
================================ */
app.listen(process.env.PORT || 3000, () => {
  console.log("Backend running di http://localhost:3000");
});