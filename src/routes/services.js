const express = require("express");
const { requireAuth, requireAdmin } = require("../middleware/auth");
const { loadData, saveData, generateId } = require("../utils/storage");

const router = express.Router();

const SERVICES_FILE = "services.json";
const defaultServices = [
  {
    id: 1,
    name: "Custom Ecommerce Development",
    description: "Tailored ecommerce platforms for your brand.",
    price: 5000,
    category: "Development",
  },
  {
    id: 2,
    name: "Shopify Store Setup",
    description: "Professional Shopify configuration and theme setup.",
    price: 2000,
    category: "Ecommerce",
  },
];

let services = loadData(SERVICES_FILE, defaultServices);
const persistServices = () => saveData(SERVICES_FILE, services);
persistServices();

router.get("/", (req, res) => {
  res.json(services);
});

router.post("/", requireAuth, requireAdmin, (req, res) => {
  const data = req.body || {};
  const service = {
    id: generateId(),
    name: data.name || "Untitled service",
    description: data.description || "",
    price: Number(data.price || 0),
    category: data.category || "General",
  };
  services.push(service);
  persistServices();
  res.status(201).json(service);
});

router.put("/:id", requireAuth, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const index = services.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Service not found" });
  }
  const data = req.body || {};
  services[index] = { ...services[index], ...data, id };
  persistServices();
  res.json(services[index]);
});

router.delete("/:id", requireAuth, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const exists = services.some((s) => s.id === id);
  if (!exists) {
    return res.status(404).json({ message: "Service not found" });
  }
  services = services.filter((s) => s.id !== id);
  persistServices();
  res.status(204).end();
});

module.exports = router;


