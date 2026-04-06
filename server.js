const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ DB Connection Error:", err));

// ✅ Schema
const messageSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

// ✅ Model
const Message = mongoose.model("Message", messageSchema);

// ✅ API Route
app.post("/api/contact", async (req, res) => {
  try {
    console.log("✅ API HIT");

    const { name, email, message } = req.body;

    const newMessage = new Message({
      name,
      email,
      message
    });

    await newMessage.save();

    res.json({ message: "Message sent successfully!" });

  } catch (err) {
    console.log("❌ DB ERROR:", err);
    res.status(500).json({ message: "Database error" });
  }
});

// ✅ Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ✅ Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});