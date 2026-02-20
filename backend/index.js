import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import studentRoutes from "./routes/studentRoutes.js";
import connectDB from "./config/db.js";

dotenv.config();
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  })
);
app.use(express.json({ limit: "50mb" }));

app.use("/api/students", studentRoutes);
const start = async () => {
  try {
    await connectDB();
    app.listen(5001, () => {
      console.log("🚀 Server is live on http://127.0.0.1:5001");
    });
  } catch (err) {
    console.log("Failed to start:", err);
  }
};

start();
