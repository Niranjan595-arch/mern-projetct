import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { MyTeam, User } from "./model/Model.js";
import { isAdmin, verifyToken } from "./jwtmiddleware/auth.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const BASE_URL = "https://api.football-data.org/v4";
const FOOTBALL_API_KEY = process.env.FOOTBALL_API_KEY;
const headers = { "X-Auth-Token": FOOTBALL_API_KEY };

async function ensureAdmin() {
  const email = "admin@example.com";
  const password = "admin123";
  const existing = await User.findOne({ email });
  const hashedPassword = await bcrypt.hash(password, 10);
  if (!existing) {
    await User.create({ username: "admin", email, password: hashedPassword, role: "admin" });
    console.log("Admin created");
  } else {
    await User.findOneAndUpdate({ email }, { password: hashedPassword, role: "admin" });
    console.log("Admin password updated");
  }
}

app.post("/api/auth/register", async (req, res) => {
  try {
    let { username, email, password, role } = req.body;
    email = email.trim().toLowerCase();
    if (!username || !email || !password) return res.status(400).json({ message: "All fields required" });
    const existed = await User.findOne({ email });
    if (existed) return res.status(400).json({ message: "User already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username, email, password: hashedPassword, role });
    res.json({ message: "Registration successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    let { email, password } = req.body;
    email = email.trim().toLowerCase();
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid user" });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "30d" });
    res.json({ token, user: { id: user._id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/fpl/players", async (req, res) => {
  try {
    const response = await fetch("https://fantasy.premierleague.com/api/bootstrap-static/");
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "FPL fetch failed" });
  }
});

app.get("/competitions", async (req, res) => {
  try {
    const response = await fetch(`${BASE_URL}/competitions`, { headers });
    const data = await response.json();
    res.json(data.competitions || []);
  } catch (err) {
    res.status(500).json({ error: "Competitions fetch failed" });
  }
});

app.get("/competitions/:code/standings",async (req, res) => {
  try {
    const { code } = req.params;
    const response = await fetch(`${BASE_URL}/competitions/${code}/standings`, { headers });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Standings fetch failed" });
  }
});

app.get("/matches/:code", async (req, res) => {
  try {
    const { code } = req.params;
    const response = await fetch(`${BASE_URL}/competitions/${code}/matches`, { headers });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Matches fetch failed" });
  }
});

app.post("/api/myteam/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { players } = req.body;
    if (!Array.isArray(players) || players.length !== 11) return res.status(400).json({ msg: "Must select 11 players" });
    const team = await MyTeam.findOneAndUpdate(
      { userId },
      { players },
      { new: true, upsert: true }
    );
    res.json({ msg: "Team saved successfully", team });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

app.get("/myteam/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const team = await MyTeam.findOne({ userId });
    res.json(team?.players || []); 
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/api/admin/teams", verifyToken, isAdmin, async (req, res) => {
  try {
    const teams = await MyTeam.find().populate("userId", "username email role");
    res.json(teams);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URL)
  .then(async () => {
    console.log("MongoDB connected");
    await ensureAdmin();
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch(err => console.error("MongoDB connection error:", err));
