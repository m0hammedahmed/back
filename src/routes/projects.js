const express = require("express");
const { requireAuth, requireAdmin } = require("../middleware/auth");
const { loadData, saveData, generateId } = require("../utils/storage");

const router = express.Router();

const PROJECTS_FILE = "projects.json";
const defaultProjects = [
  {
    id: 1,
    name: "Premium Shopify Fashion Store",
    client: "Fashion Brand",
    status: "completed",
    progress: 100,
    revenue: 12000,
    deadline: "2025-11-15",
    team: 3,
    mediaType: "image",
    mediaUrl:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&h=600&fit=crop",
    projectLink: "https://example.com/fashion-shopify",
    review:
      "4pixels delivered a stunning Shopify store that increased our sales and brand trust.",
  },
  {
    id: 2,
    name: "ERP Integration for Retail",
    client: "Retail Solutions Inc.",
    status: "active",
    progress: 70,
    revenue: 20000,
    deadline: "2026-02-05",
    team: 4,
    mediaType: "image",
    mediaUrl:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&h=600&fit=crop",
    projectLink: "https://example.com/retail-erp",
    review:
      "Smooth ERP integration with clear dashboards and automation across departments.",
  },
];

let projects = loadData(PROJECTS_FILE, defaultProjects);
const persistProjects = () => saveData(PROJECTS_FILE, projects);
persistProjects();

router.get("/", (req, res) => {
  res.json(projects);
});

// Admin: create project
router.post("/", requireAuth, requireAdmin, (req, res) => {
  const data = req.body || {};

  const newProject = {
    id: generateId(),
    name: data.name || "Untitled project",
    client: data.client || "",
    status: data.status || "pending",
    progress: Number(data.progress || 0),
    revenue: Number(data.revenue || 0),
    deadline: data.deadline || "",
    team: Number(data.team || 1),
    mediaType: data.mediaType || "image",
    mediaUrl: data.mediaUrl || "",
    projectLink: data.projectLink || "",
    review: data.review || "",
  };

  projects.push(newProject);
  persistProjects();
  res.status(201).json(newProject);
});

// Admin: update project
router.put("/:id", requireAuth, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Project not found" });
  }

  const data = req.body || {};
  const updated = {
    ...projects[index],
    ...data,
    id,
  };

  projects[index] = updated;
  persistProjects();
  res.json(updated);
});

// Admin: delete project
router.delete("/:id", requireAuth, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const exists = projects.some((p) => p.id === id);
  if (!exists) {
    return res.status(404).json({ message: "Project not found" });
  }
  projects = projects.filter((p) => p.id !== id);
  persistProjects();
  res.status(204).end();
});

module.exports = router;


