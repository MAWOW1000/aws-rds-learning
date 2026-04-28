require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/users");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static UI
app.use(express.static(path.join(__dirname, "..", "public")));

// API routes
app.get("/api", (req, res) => {
  res.json({ message: "AWS RDS Learning API", endpoints: { users: "/api/users", info: "/api/info" } });
});

app.get("/api/info", (req, res) => {
  res.json({
    dbHost: process.env.DB_HOST,
    dbName: process.env.DB_NAME,
    engine: "MySQL 8",
    provider: "AWS RDS",
  });
});

app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
