import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3002;

app.get("/", (req, res) => res.json({ message: "Day 2 - User Model", dbStatus: mongoose.connection.readyState === 1 ? "Connected ✅" : "Not connected ❌" }));

app.post("/users", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

await mongoose.connect(process.env.MONGODB_URI);
console.log("✅ Connected to MongoDB Atlas");
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
