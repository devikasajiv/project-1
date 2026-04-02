const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// 🔥 Railway MySQL connection (YOUR DETAILS)
const db = mysql.createConnection({
  host: "interchange.proxy.rlwy.net",
  user: "root",
  password: "DcxNIVIZOsbDMKAYAgydzgTUszdhrTsg",   // 🔴 paste from Railway
  database: "railway",
  port: 10375
});

// Connect DB
db.connect((err) => {
  if (err) {
    console.log("❌ DB connection failed:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

// API route
app.post("/api/contact", (req, res) => {
  console.log("✅ API HIT");

  const { name, email, message } = req.body;

  const query = "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)";

  db.query(query, [name, email, message], (err) => {
    if (err) {
      console.error("❌ DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ message: "Message sent successfully!" });
  });
});

// Home route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});