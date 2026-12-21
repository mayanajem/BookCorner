require("dotenv").config({ quiet: true });
const express = require("express");
const authRoutes = require("./authRoutes");
const bookRoutes = require("./bookRoutes");
const requireLogin = require("./requireLogin");

const secret = process.env.JWT_SECRET;
if (!process.env.DATABASE_URL || !secret || secret.trim().length < 32) {
  throw new Error("Set DATABASE_URL and a JWT_SECRET of at least 32 characters in backend/.env.");
}

const app = express();
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/", (req, res) => res.json({ message: "BookCorner API is running!" }));
app.use(express.json({ limit: "64kb" }));
app.use("/api/auth", authRoutes);
app.use("/api/books", requireLogin, bookRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

app.use((error, req, res, next) => {
  if (error.code === "P2002") {
    return res.status(409).json({ error: "This email is already registered." });
  }
  if (error.code === "P2025") {
    return res.status(404).json({ error: "Book not found." });
  }
  if (error.status === 400 || error.status === 413 || error.status === 415) {
    return res.status(error.status).json({ error: "Check the JSON format and size." });
  }
  console.error("Request failed:", error.code || error.name);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => console.log(`BookCorner API running on port ${port}`));
}

module.exports = app;
