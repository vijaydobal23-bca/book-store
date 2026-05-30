import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, trim: true },
  image: { type: String, default: "" },
  title: { type: String, default: "" },
  file: {
    originalName: { type: String, required: true },
    fileName: { type: String, required: true },
    path: { type: String, required: true },
    mimetype: { type: String, required: true },
    size: { type: Number, required: true }
  }
}, { timestamps: true });

const Books = mongoose.model("Book", bookSchema);

export default Books;
 