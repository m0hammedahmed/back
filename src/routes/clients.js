const express = require("express");
const { requireAuth, requireAdmin } = require("../middleware/auth");
const { loadData, saveData, generateId } = require("../utils/storage");

const router = express.Router();

const CLIENTS_FILE = "clients.json";
const defaultClients = [
  {
    id: 1,
    name: "TechCorp Inc.",
    email: "contact@techcorp.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc.",
    reviews: [
      {
        id: 1,
        rating: 5,
        comment: "Excellent service and professional team!",
        date: "2025-11-10",
      },
    ],
  },
  {
    id: 2,
    name: "Fashion Brand",
    email: "hello@fashionbrand.com",
    phone: "+1 (555) 234-5678",
    company: "Fashion Brand LLC",
    reviews: [
      {
        id: 2,
        rating: 4,
        comment: "Great work, very satisfied with the results.",
        date: "2025-10-25",
      },
    ],
  },
];

let clients = loadData(CLIENTS_FILE, defaultClients);
const persistClients = () => saveData(CLIENTS_FILE, clients);
persistClients();

router.get("/", (req, res) => {
  res.json(clients);
});

router.post("/", requireAuth, requireAdmin, (req, res) => {
  const data = req.body || {};
  const client = {
    id: generateId(),
    name: data.name || "",
    email: data.email || "",
    phone: data.phone || "",
    company: data.company || "",
    reviews: [],
  };
  clients.push(client);
  persistClients();
  res.status(201).json(client);
});

router.put("/:id", requireAuth, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const index = clients.findIndex((c) => c.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Client not found" });
  }
  const data = req.body || {};
  clients[index] = {
    ...clients[index],
    ...data,
    id,
  };
  persistClients();
  res.json(clients[index]);
});

router.delete("/:id", requireAuth, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const exists = clients.some((c) => c.id === id);
  if (!exists) {
    return res.status(404).json({ message: "Client not found" });
  }
  clients = clients.filter((c) => c.id !== id);
  persistClients();
  res.status(204).end();
});

// Reviews
router.post("/:id/reviews", requireAuth, requireAdmin, (req, res) => {
  const clientId = Number(req.params.id);
  const client = clients.find((c) => c.id === clientId);
  if (!client) {
    return res.status(404).json({ message: "Client not found" });
  }
  const data = req.body || {};
  const review = {
    id: generateId(),
    rating: Number(data.rating || 5),
    comment: data.comment || "",
    date: new Date().toISOString().split("T")[0],
  };
  client.reviews.push(review);
  persistClients();
  res.status(201).json(review);
});

router.delete("/:id/reviews/:reviewId", requireAuth, requireAdmin, (req, res) => {
  const clientId = Number(req.params.id);
  const reviewId = Number(req.params.reviewId);

  const client = clients.find((c) => c.id === clientId);
  if (!client) {
    return res.status(404).json({ message: "Client not found" });
  }

  const exists = client.reviews.some((r) => r.id === reviewId);
  if (!exists) {
    return res.status(404).json({ message: "Review not found" });
  }

  client.reviews = client.reviews.filter((r) => r.id !== reviewId);
  persistClients();
  res.status(204).end();
});

module.exports = router;


