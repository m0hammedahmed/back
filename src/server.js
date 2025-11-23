require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

// Routes
const authRoutes = require("./routes/auth");
const projectRoutes = require("./routes/projects");
const servicesRoutes = require("./routes/services");
const clientsRoutes = require("./routes/clients");
const requestsRoutes = require("./routes/requests");

const app = express();

// Config
const PORT = process.env.PORT || 3000; 
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "https://4pixels-1l82.vercel.app";

// Middleware
app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    credentials: true,
  })
);

app.use(express.json());
app.use(morgan("dev"));

// Test route
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "4pixels backend running" });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/clients", clientsRoutes);
app.use("/api/requests", requestsRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`4pixels backend listening on port ${PORT}`);
});
