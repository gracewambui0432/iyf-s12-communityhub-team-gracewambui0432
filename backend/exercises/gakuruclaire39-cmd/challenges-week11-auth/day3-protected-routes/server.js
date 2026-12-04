import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./models/User.js";
import { protect } from "./middleware/auth.js";
dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || "mysecret123";

app.get("/", (req, res) => res.json({ message: "Day 3 - Protected Routes", dbStatus: mongoose.connection.readyState === 1 ? "Connected ✅" : "Not connected ❌" }));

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

app.get("/profile", protect, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});

await mongoose.connect(process.env.MONGODB_URI);
console.log("✅ Connected to MongoDB Atlas");
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
