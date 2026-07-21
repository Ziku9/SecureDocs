const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const documentRoutes = require("./routes/documentRoutes");
console.log("authRoutes =", authRoutes);
console.log("documentRoutes =", documentRoutes);
const app = express();

/* -----------------------------
   Global Middlewares
------------------------------ */

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

/* -----------------------------
   API Routes
------------------------------ */

// Authentication Routes
app.use("/api/auth", authRoutes);

// Document Routes
app.use("/api/documents", documentRoutes);

/* -----------------------------
   Health Check Route
------------------------------ */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SecureDocs API is running",
  });
});

module.exports = app;
