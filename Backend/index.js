const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();   // ✅ load .env file

const app = express();
app.use(express.json());
app.use(cors());

// Import Mongoose models
const SignupModel = require("./models/Signup");
const NewsModel = require("./models/news");

// ✅ Connect to MongoDB Atlas using .env
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ DB connection error:", err.message));

// ------------------- AUTH ROUTES -------------------

// Signup Route
app.post("/api/signup", async (req, res) => {
  try {
    const { fname, lname, email, password } = req.body;

    if (!fname || !lname || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const existingUser = await SignupModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" });
    }

    await SignupModel.create({ fname, lname, email, password });
    res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    console.error("❌ Signup error:", error.message);
    res.status(500).json({ error: "Server error during signup" });
  }
});

// Signin Route
app.post("/api/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const user = await SignupModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "No Record Found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ error: "Password incorrect" });
    }

    res.status(200).json({ message: "Signin successful" });
  } catch (error) {
    console.error("❌ Signin error:", error.message);
    res.status(500).json({ error: "Server error during signin" });
  }
});

// ------------------- NEWS ROUTE -------------------

// Fetch news (from DB or API)
app.get("/api/news/:category?", async (req, res) => {
  const category = req.params.category || "general";
  try {
    // Example: fetch from external API (uncomment if needed)
    /*
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${process.env.NEWS_API_KEY}`
    );
    return res.json(response.data.articles);
    */

    // ✅ Fetch news from MongoDB
    const newsFromDB = await NewsModel.find(
      category === "general" ? {} : { category }
    );
    res.json(newsFromDB);
  } catch (error) {
    console.error("❌ News fetch error:", error.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

// ------------------- DEFAULT ROUTE -------------------
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the News API" });
});

// ✅ Start server using PORT from .env (fallback to 4000)
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});