import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import projectRoutes from "./routes/projectRoutes.js"; // Import the new router

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", projectRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Structra Server running on port ${PORT}`),
);
