import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bookRouter from "./routes/book.route.js";
import cors from 'cors';
import userRouter from './routes/user.route.js'
import path from "path";

dotenv.config();

const app = express();
app.use(cors());

app.use(express.json()); // Recommended for handling JSON bodies
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use("/uploads", express.static(path.resolve("uploads")));

const PORT = process.env.PORT || 3000;
const MongoDBURI = process.env.MongoDBURI;

// Connect to MongoDB
mongoose
  .connect(MongoDBURI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

app.use("/book", bookRouter);
app.use('/user' , userRouter);


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
}); 
