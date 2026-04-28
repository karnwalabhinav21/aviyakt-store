require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

/* ===============================
   MIDDLEWARE
================================ */
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());

/* ===============================
   ROUTES
================================ */

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server running" });
});

// Razorpay payment routes
const paymentRoutes = require("./routes/payment");
app.use("/api/payment", paymentRoutes);

/* ===============================
   SERVER START
================================ */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
