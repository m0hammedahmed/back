const express = require("express");
const { requireAuth, requireAdmin } = require("../middleware/auth");
const { loadData, saveData, generateId } = require("../utils/storage");

const router = express.Router();

const REQUESTS_FILE = "requests.json";

let requests = loadData(REQUESTS_FILE, []);
const persistRequests = () => saveData(REQUESTS_FILE, requests);
persistRequests();

router.get("/", requireAuth, requireAdmin, (req, res) => {
  res.json(requests);
});

router.post("/", (req, res) => {
  const data = req.body || {};
  const request = {
    id: generateId(),
    submittedAt: new Date().toISOString(),
    ...data,
  };
  requests.push(request);
  persistRequests();
  res.status(201).json(request);
});

module.exports = router;


