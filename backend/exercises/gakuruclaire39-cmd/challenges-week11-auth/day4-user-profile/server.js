import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./models/User.js";
import Post from "./models/Post.js";
import { protect } from "./middleware/auth.js";
dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || "mysecret123";

app.get("/", (req, res) => res.json({ message: "Day 4 - User Profile", dbStatus: mongoose.connection.readyState === 1 ? "Connected ✅" : "Not connected ❌" }));

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  res.json({ message: "Registered", user: { id: user._id, name: user.name, email: user.email } });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: "Wrong password" });
  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1d" });
  res.json({ message: "Logged in", token });
});

// DAY 4 ROUTES
app.get("/api/users/me", protect, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});

app.put("/api/users/me", protect, async (req, res) => {
  const { name, email } = req.body;
  const user = await User.findByIdAndUpdate(req.user.id, { name, email }, { new: true }).select("-password");
  res.json({ message: "Profile updated", user });
});

app.get("/api/users/:id/posts", async (req, res) => {
  const posts = await Post.find({ author: req.params.id });
  res.json(posts);
});

// For testing - create a post
app.post("/api/posts", protect, async (req, res) => {
  const post = await Post.create({ ...req.body, author: req.user.id });
  res.json(post);
});

await mongoose.connect(process.env.MONGODB_URI);
console.log("✅ Connected to MongoDB Atlas");
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
