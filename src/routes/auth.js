const express = require("express");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../middleware/auth");
const { loadData, saveData, generateId } = require("../utils/storage");

const router = express.Router();

const USERS_FILE = "users.json";
const defaultUsers = [
  {
    id: 1,
    email: "admin@4pixels.com",
    passwordHash: bcrypt.hashSync("admin123", 10),
    role: "admin",
    name: "Admin User",
  },
  {
    id: 2,
    email: "user@4pixels.com",
    passwordHash: bcrypt.hashSync("user123", 10),
    role: "user",
    name: "Regular User",
  },
];

let users = loadData(USERS_FILE, defaultUsers);

const persistUsers = () => saveData(USERS_FILE, users);
persistUsers();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = generateToken({ id: user.id, email: user.email, role: user.role });

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    },
  });
});

router.post("/register", async (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  const existing = users.find((u) => u.email === email);
  if (existing) {
    return res.status(400).json({ message: "An account with this email already exists." });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = {
    id: generateId(),
    email,
    passwordHash,
    role: "user",
    name,
  };
  users.push(newUser);
  persistUsers();

  const token = generateToken({ id: newUser.id, email: newUser.email, role: newUser.role });

  res.status(201).json({
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
      name: newUser.name,
    },
  });
});

router.post("/google", (req, res) => {
  const { email, name } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required." });
  }

  let user = users.find((u) => u.email === email);
  if (!user) {
    user = {
      id: generateId(),
      email,
      passwordHash: "",
      role: "user",
      name: name || "Google User",
    };
    users.push(user);
    persistUsers();
  }

  const token = generateToken({ id: user.id, email: user.email, role: user.role });

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    },
  });
});

module.exports = router;


