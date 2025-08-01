import express from "express";
import dotenv from "dotenv";
dotenv.config(); // Load environment variables from .env file
import cors from "cors";


// Import DB connection function
import connectdb from "./config/connectdb.js";


const app = express();
const PORT = 3000  || process.env.PORT ;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Route
app.get("/health", (req, res) => {
  res.json({
    message: "server running healthy",
  });
});

// Start server and connect to DB
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
  connectdb(); 
});