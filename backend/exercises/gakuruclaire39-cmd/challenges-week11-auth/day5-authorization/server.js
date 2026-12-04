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

app.get("/", (req, res) => res.json({ message: "Day 5 - Authorization", dbStatus: mongoose.connection.readyState === 1 ? "Connected ✅" : "Not connected ❌" }));

app.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User already exists" });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role: role || "user" });
    res.json({ message: "Registered", user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: "Wrong password" });
  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
  res.json({ message: "Logged in", token, user: { id: user._id, name: user.name, role: user.role } });
});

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

app.post("/api/posts", protect, async (req, res) => {
  const post = await Post.create({ ...req.body, author: req.user.id });
  res.json(post);
});

app.put("/api/posts/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can only edit your own posts" });
    }
    const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Post updated", post: updated });
  } catch (err) { res.status(400).json({ message: "Invalid post ID" }); }
});

app.delete("/api/posts/:id", protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can only delete your own posts" });
    }
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (err) { res.status(400).json({ message: "Invalid post ID" }); }
});

await mongoose.connect(process.env.MONGODB_URI);
console.log("✅ Connected to MongoDB Atlas");
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
