import Books from "../model/book.model.js";
import path from "path";

export const getBook = async (req, res) => {
  try {
    const books = await Books.find().sort({ createdAt: -1 });
    const baseUrl = `${req.protocol}://${req.get("host")}`;

    const data = books.map((book) => ({
      ...book.toObject(),
      pdfUrl: book.file?.path ? `${baseUrl}/${book.file.path}`.replace(/\\/g, "/") : null
    })); 

    res.status(200).json(data);
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const uploadBook = async (req, res) => {
  try {
    const { name, price, category, image, title } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "PDF file is required (field name: pdf)." });
    }

    if (!name || !category || typeof price === "undefined") {
      return res.status(400).json({ error: "name, price, and category are required." });
    }

    const parsedPrice = Number(price);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ error: "price must be a valid non-negative number." });
    }

    const newBook = await Books.create({
      name,
      price: parsedPrice,
      category,
      image: image || "",
      title: title || "",
      file: {
        originalName: req.file.originalname,
        fileName: req.file.filename,
        path: req.file.path.replace(/\\/g, "/"),
        mimetype: req.file.mimetype,
        size: req.file.size
      }
    });

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const response = {
      ...newBook.toObject(),
      pdfUrl: `${baseUrl}/${newBook.file.path}`.replace(/\\/g, "/")
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error("Upload Error:", err);
    return res.status(500).json({ error: "Failed to upload book PDF." });
  }
};

export const getBookPdfById = async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book || !book.file?.path) {
      return res.status(404).json({ error: "Book or PDF not found." });
    }

    const absolutePath = path.resolve(book.file.path);
    return res.sendFile(absolutePath);
  } catch (err) {
    console.error("PDF Fetch Error:", err);
    return res.status(500).json({ error: "Failed to fetch PDF file." });
  }
};
