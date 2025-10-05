import React, { useState } from 'react';
import ColorPicker from './ColorPicker';

const ProductCard = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState('yellow');

  const renderStars = (rating) => {
    const numRating = parseFloat(rating);
    const fullStars = Math.floor(numRating);
    const hasHalfStar = numRating % 1 !== 0;

    return (
      <div className="flex items-center justify-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-yellow-500 text-lg">
            {i < fullStars ? '★' : i === fullStars && hasHalfStar ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
      {/* Product Image */}
      <div className="aspect-square bg-gray-50 flex items-center justify-center p-6">
        <img
          src={product.images[selectedColor]}
          alt={product.name}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Product Info */}
      <div className="p-4 text-center">
        {/* Stars */}
        {renderStars(product.popularityRating)}

        {/* Product Title */}
        <h3 className="font-avenir text-sm font-normal mb-2">
          {product.name}
        </h3>

        {/* Price */}
        <p className="font-montserrat text-[15px] font-normal mb-3">
          ${product.price.toFixed(2)} USD
        </p>

        {/* Color Name & Picker */}
        <div className="flex items-center justify-center gap-3">
          <span className="font-montserrat text-[15px] font-normal text-gray-700">
            {selectedColor === 'yellow' && 'Yellow Gold'}
            {selectedColor === 'white' && 'White Gold'}
            {selectedColor === 'rose' && 'Rose Gold'}
          </span>
          <ColorPicker
            selectedColor={selectedColor}
            onColorChange={setSelectedColor}
          />
        </div>

        {/* Rating Text */}
        <p className="text-xs text-gray-500 mt-2">
          {product.popularityRating}/5
        </p>
      </div>
    </div>
  );
};

export default ProductCard;