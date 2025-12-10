/*
 * backend/src/index.js
 * Simple Express + Socket.io server for the Session Chat assignment.
 * Routes:
 *  - GET /api/messages
 *  - POST /api/messages
 *  - POST /api/upload
 * Uses Mongoose for Message persistence in MongoDB.
 */

require("dotenv").config();
const path = require("path");
const fs = require("fs");
const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

// ----- CONFIG .env values -----
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/session-chat";

// ----- MIDDLEWARE -----
app.use(express.json());          // parse JSON request bodies
app.use(cors({ origin: "*"}));    // allow requests from frontend (change origin if needed)

// ----- server uploaded imgs ----
const uploadsFolder = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsFolder)){
  fs.mkdirSync(uploadsFolder);
}
app.use("/uploads", express.static(uploadsFolder));

// ----- MULTER setup(file upload) -----
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsFolder),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});
const upload = multer({ storage });

// ----- MONGOOSE MODEL for msgs -----
const messageSchema = new mongoose.Schema({
  username: { type: String, required: true },
  text: { type: String },
  imageUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});
const Message = mongoose.model("Message", messageSchema);

// ----- SOCKET.IO setup -----
const io = new Server(server, {
  cors: { origin: "*" }, 
});

io.on("connection", (socket) => {
  console.log("socket connected:", socket.id);

  socket.on("typing", (payload) => {
    socket.broadcast.emit("typing", payload);    // broadcast typing to other clients
  });

  socket.on("disconnect", () => {
    console.log("socket disconnected:", socket.id);
  });
});

// ----- rest API ROUTES -----
// GET /api/messages - return all messages (oldest first)
app.get("/api/messages", async (req, res) => {
  try {
    const msgs = await Message.find({}).sort({ createdAt: 1 }).limit(200);
    res.json(msgs);
  } catch (err) {
    console.error("GET /api/messages error:",err);
    res.status(500).json({ error: "Server error" });
  }
});

// POST message (create and emit via socket)
app.post("/api/messages", async (req, res) => {
  try {
    const { username, text, imageUrl } = req.body;
    if (!username) return res.status(400).json({ error: "username required" });

    const m = new Message({ username, text, imageUrl });
    await m.save();

    // save msg to mongoDB then send to all connected clients
    io.emit("new_message", m);
    res.json(m);
  } catch (err) {
    console.error("POST /api/messages error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// POST  handle image uploads
app.post("/api/upload", upload.single("file"), (req, res) => {
  try{
    if (!req.file) {
      return res.status(400).json({ error: "file required" });
    }
      // URL accessible by frontend
     const url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
     res.json({ url });
   } catch (err) {
    console.error("POST /api/upload error:", err);
    res.status(500).json({ error: "Server error"});
   }
});

// ----- START after connecting to DB(mongoDB)-----
async function start() {
  try {
    await mongoose.connect(MONGO_URI, {
       useNewUrlParser: true, 
       useUnifiedTopology: true 
      });
    console.log("Connected to MongoDB:", MONGO_URI);
    server.listen(PORT, () =>{
       console.log("Server running on port", PORT);
    });
  } catch (err) {
    console.error("Failed to start:", err);
    process.exit(1);
  }
}
start();
