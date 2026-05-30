import React from "react";
import { useNavigate } from "react-router-dom";

function Cards({item}) {
  const navigate = useNavigate();

  const openPdfViewer = () => {
    if (!item?._id) return;
    if (!item?.pdfUrl) {
      alert("No PDF uploaded for this book yet.");
      return;
    }
    navigate(`/book/${item._id}`);
  };

  return (
    <div className="mt-4 my-3 p-3">
      <div className="card bg-base-100 w-[90%] sm:w-[80%] md:w-[85%] lg:w-[85%] xl:w-[90%] mx-auto hover:scale-105 transition-all duration-300" >
        <figure onClick={openPdfViewer} className="cursor-pointer">
          <img
            src={item.image}
            alt={item.name || "book"}
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {item.name}
            <div className="badge badge-secondary">{item.category}</div>
          </h2>
          <p>
           {item.title}
          </p>
          <div className="card-actions justify-between">
            <div className="badge badge-outline p-4">Price {item.price}</div>
            <div className="badge badge-outline bg bg-black hover:bg-pink-500 duration-300 text-white p-4 cursor-pointer">Buy Now</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;
