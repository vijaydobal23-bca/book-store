import React, { useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import Navbar from "./navbar";
import Footer from "./footer";
import { useAuth } from "../context/authProvider";

function AdminUpload() {
  const [authUser] = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    category: "free",
    price: "",
    image: "",
    pdf: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!authUser || authUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "pdf") {
      setFormData((prev) => ({ ...prev, pdf: files?.[0] || null }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.pdf) {
      alert("Please select a PDF file.");
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("title", formData.title);
      payload.append("category", formData.category);
      payload.append("price", formData.price);
      payload.append("image", formData.image);
      payload.append("pdf", formData.pdf);

      await axios.post("http://localhost:3000/book/upload", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
          "x-user-id": authUser._id,
        },
      });

      alert("Book and PDF uploaded successfully.");
      setFormData({
        name: "",
        title: "",
        category: "free",
        price: "",
        image: "",
        pdf: null,
      });
      const fileInput = document.getElementById("admin-pdf-input");
      if (fileInput) fileInput.value = "";
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.response?.data?.error || "Upload failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-screen-md mx-auto px-4 py-24">
        <h1 className="text-3xl font-bold mb-6">Admin PDF Upload</h1>
        <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-md p-6 space-y-4">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            placeholder="Book name"
            required
          />
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            placeholder="Book title"
          />
          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            placeholder="Image URL (or /book1.jpg)"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-md p-2"
              required
            >
              <option value="free">free</option>
              <option value="paid">paid</option>
            </select>
            <input
              name="price"
              type="number"
              min="0"
              value={formData.price}
              onChange={handleChange}
              className="w-full border rounded-md p-2"
              placeholder="Price"
              required
            />
          </div>
          <input
            id="admin-pdf-input"
            name="pdf"
            type="file"
            accept="application/pdf"
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            required
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 disabled:opacity-60"
          >
            {isSubmitting ? "Uploading..." : "Upload Book PDF"}
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default AdminUpload;
