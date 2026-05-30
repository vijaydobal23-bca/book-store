import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { getBook, uploadBook, getBookPdfById } from "../controller/book.controller.js";
import { requireAdmin } from "../middleware/admin.middleware.js";

const bookRouter = express.Router();

const uploadDir = path.join("uploads", "books");
if (!fs.existsSync(uploadDir)) { 
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/\s+/g, "-").replace(/[^\w.-]/g, "");
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype !== "application/pdf") {
    return cb(new Error("Only PDF files are allowed."));
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 20 * 1024 * 1024 }
});

bookRouter.get("/", getBook);
bookRouter.post("/upload", requireAdmin, (req, res, next) => {
  upload.single("pdf")(req, res, (err) => {
    if (!err) return next();
    return res.status(400).json({ error: err.message || "Invalid upload request." });
  });
}, uploadBook);
bookRouter.get("/:id/pdf", getBookPdfById);

export default bookRouter;
