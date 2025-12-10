import React from "react";
import { Link } from "react-router-dom";

const Product = ({ pdt }) => {
  const { id, title, image, description, price } = pdt;

  return (
    // Base Container: Off-white background, heavy border, slight skew for hand-made feel.
    // Font is serif for a classic, timeless look.
    <Link
      to={`/products/${id}`}
      className="group flex flex-col bg-amber-50 border-4 border-amber-900 shadow-md transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg overflow-hidden cursor-pointer font-serif"
    >
      {/* Image Container: Padded inner frame look */}
      <div className="relative h-72 w-full bg-white p-4 flex items-center justify-center border-b-2 border-amber-900 overflow-hidden">
        <img
          src={image}
          alt={title}
          // Subtle, slower scale to suggest fragility/age
          className="object-contain h-full w-full group-hover:scale-[1.01] transition-transform duration-700 ease-out"
        />
      </div>

      {/* Content Section: Text styled like a label */}
      <div className="flex-1 p-6 flex flex-col">
        {/* Title & Price: Title is uppercase, price uses the muted red/brown */}
        <div className="flex justify-between items-end mb-4 border-b border-dashed border-amber-300 pb-2">
          {/* Title: Uppercase, slightly bolder, tracking wide */}
          <h3
            className="text-lg font-bold text-amber-900 line-clamp-2 uppercase tracking-wide"
            title={title}
          >
            {title}
          </h3>

          {/* Price: Distinguished and colored */}
          <span className="text-xl font-extrabold text-red-800 ml-4">
            ${price}
          </span>
        </div>

        {/* Description: Included back, but styled in a subtle, descriptive manner */}
        <p className="text-sm text-amber-700 mb-6 flex-1 line-clamp-3 italic">
          {description}
        </p>

        {/* Action Button: Solid, deep color for a stamp/label feel */}
        <button className="w-full py-2 px-4 bg-amber-900 text-amber-50 font-semibold tracking-wider uppercase border-2 border-amber-900 hover:bg-red-800 hover:border-red-800 transition-colors duration-300 flex items-center justify-center gap-2">
          View Item
          {/* Replaced SVG with a simpler arrow character */}
          <span className="text-lg leading-none">→</span>
        </button>
      </div>
    </Link>
  );
};

export default Product;
