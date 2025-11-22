require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const authRoutes = require("./routes/auth");
const projectRoutes = require("./routes/projects");
const servicesRoutes = require("./routes/services");
const clientsRoutes = require("./routes/clients");
const requestsRoutes = require("./routes/requests");

const app = express();

// Basic config
const PORT = process.env.PORT || 5000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "4pixels backend running" });
});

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

app.listen(PORT, () => {
  console.log(`4pixels backend listening on port ${PORT}`);
});

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");

const authRoutes = require("./routes/auth");
const projectRoutes = require("./routes/projects");
const servicesRoutes = require("./routes/services");
const clientsRoutes = require("./routes/clients");
const requestsRoutes = require("./routes/requests");

const app = express();

// Basic config
const PORT = process.env.PORT || 5000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:3000";

// Middleware
app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/clients", clientsRoutes);
app.use("/api/requests", requestsRoutes);

// Serve React frontend
app.use(express.static(path.join(__dirname, "../4pixels-frontend/build")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../4pixels-frontend/build", "index.html"));
});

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
const path = require("path");
app.use(express.static(path.join(__dirname, "../4pixels-frontend/build")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../4pixels-frontend/build", "index.html"));
});
