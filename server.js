import dotenv from "dotenv";
dotenv.config(); // load .env first

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

// import routes
import authRoutes from "./routes/authRoutes.js";
import classroomRoutes from "./routes/classroomRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import courseRoutes from "./routes/courseRoutes.js"; // <-- NEW (added)

// CREATE APP FIRST (IMPORTANT)
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// connect database
connectDB();

// routes (MOUNT after app is created)
app.use("/api/auth", authRoutes);
app.use("/api/classroom", classroomRoutes);
app.use("/api/classrooms", classroomRoutes); // <-- alias added (safe)
app.use("/api/student", studentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/course", courseRoutes); // <-- NEW (added)

// test endpoint
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
