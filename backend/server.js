const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const Stats = require("./models/Stats");

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173"
}));

/* ================= DB CONNECT ================= */
connectDB();

/* ================= HOME ================= */
app.get("/", (req, res) => {
  res.send("🚀 Backend is running successfully");
});

/* ================= SAVE DATA ================= */
app.post("/api/stats", async (req, res) => {
  try {
    const data = await Stats.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= GET STATS ================= */
app.get("/api/stats/:username", async (req, res) => {
  try {
    const data = await Stats.findOne({ username: req.params.username });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= LEETCODE API (MOCK) ================= */
app.get("/api/leetcode/:username", (req, res) => {
  const { username } = req.params;

  res.json({
    username,
    totalSolved: 213,
    easySolved: 80,
    mediumSolved: 100,
    hardSolved: 33,
  });
});

/* ================= CODECHEF API (MOCK) ================= */
app.get("/api/codechef/:username", (req, res) => {
  const { username } = req.params;

  res.json({
    username,
    rating: 1650,
  });
});

/* ================= CODEFORCES (OPTIONAL FUTURE) ================= */
app.get("/api/codeforces/:username", (req, res) => {
  res.json({
    username: req.params.username,
    rating: 1400,
    maxRating: 1500,
  });
});

/* ================= START SERVER ================= */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running 🚀 on port ${PORT}`);
});