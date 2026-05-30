import React from "react";
import { Link, useParams } from "react-router-dom";

const API_BASE_URL = "http://localhost:3000";

function PdfViewer() {
  const { id } = useParams();
  const pdfUrl = `${API_BASE_URL}/book/${id}/pdf`;

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Book PDF</h1>
        <Link to="/" className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300">
          Back
        </Link>
      </div>

      <div className="w-full h-[80vh] border rounded-lg overflow-hidden bg-white">
        <iframe
          src={pdfUrl}
          title="Book PDF Viewer"
          className="w-full h-full"
        />
      </div>

      <a
        href={pdfUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-block mt-4 text-pink-600 underline"
      >
        Open PDF in new tab
      </a>
    </div>
  );
}

export default PdfViewer;
