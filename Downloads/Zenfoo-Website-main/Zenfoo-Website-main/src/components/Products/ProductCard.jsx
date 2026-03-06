import React, { useState } from "react";
import { getFallbackImage } from "../../utils/fallbackImages";
import { getProductDescription } from "../../utils/productDescriptions";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, incrementItem, decrementItem, getItemQuantity } = useCart();
  const quantity = getItemQuantity(product);

  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [currentImage, setCurrentImage] = useState(product.image);

  const [isOpen, setIsOpen] = useState(false);

  const productKey = `${product.name}__${product.unit}`;
  const productDescription =
    product.description || getProductDescription(product.name, product.unit);

  const handleImageError = () => {
    if (!imageError) {
      setImageError(true);
      setCurrentImage(getFallbackImage(product.name));
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    incrementItem(productKey);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    decrementItem(productKey);
  };

  const handleCardClick = () => {
    setIsOpen(true);
  }; 

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* PRODUCT CARD */}
      <div
        onClick={handleCardClick}
        className="flex-shrink-0 w-36 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-zenfoo-muted/20 overflow-hidden group cursor-pointer"
      >
        <div className="relative h-28 bg-zenfoo-muted/10 overflow-hidden">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-zenfoo-muted/20 animate-pulse"></div>
          )}

          {imageError && (
            <div className="absolute inset-0 bg-gradient-to-br from-zenfoo-muted/20 to-zenfoo-muted/30 flex items-center justify-center">
              <div className="text-zenfoo-muted text-2xl">[]</div>
            </div>
          )}

          <img
            src={currentImage}
            alt={product.name}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={handleImageError}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded && !imageError ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        <div className="p-2">
          <h3 className="text-xs font-medium text-zenfoo-dark mb-1 line-clamp-2 leading-tight h-8">
            {product.name}
          </h3>

          <p className="text-[10px] text-zenfoo-muted mb-1 line-clamp-2 leading-tight min-h-7">
            {productDescription}
          </p>

          <p className="text-xs text-zenfoo-muted mb-2">{product.unit}</p>

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-bold text-zenfoo-dark">
                Rs {product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-zenfoo-muted line-through">
                  Rs {product.originalPrice}
                </span>
              )}
            </div>

            {quantity === 0 ? (
              <button
                onClick={handleAddToCart}
                className="bg-zenfoo-primary text-white text-xs px-3 py-1 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-200 whitespace-nowrap"
                style={{ backgroundColor: "#9AC444" }}
              >
                ADD
              </button>
            ) : (
              <div
                className="flex items-center space-x-2 text-white rounded-lg px-2 py-1"
                style={{ backgroundColor: "#9AC444" }}
              >
                <button
                  onClick={handleDecrement}
                  className="text-xs font-bold hover:bg-green-600 rounded transition-colors duration-200 w-4 h-4 flex items-center justify-center"
                >
                  {quantity === 1 ? "x" : "-"}
                </button>
                <span className="text-xs font-semibold">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="text-xs font-bold hover:bg-green-600 rounded transition-colors duration-200 w-4 h-4 flex items-center justify-center"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white w-80 rounded-2xl p-4 relative animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
    <button 
  onClick={closeModal}
  className="absolute top-3 right-3 bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-600 transition"
>
  ✕
</button>
            <img
              src={currentImage}
              alt={product.name}
              className="w-full h-40 object-cover rounded-lg mb-3"
            />

            <h2 className="text-lg font-bold mb-1">{product.name}</h2>
            <p className="text-sm text-gray-500 mb-2">{productDescription}</p>

            <div className="flex justify-between items-center mb-3">
              <span className="font-semibold text-lg">
                Rs {product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm line-through text-gray-400">
                  Rs {product.originalPrice}
                </span>
              )}
            </div>

            {quantity === 0 ? (
              <button
                onClick={handleAddToCart}
                className="w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition"
              >
               Add To Cart
              </button>
            ) : (
              <div className="w-full bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-green-700 text-sm font-semibold mb-2">Added to cart</p>
                <div className="flex items-center justify-center gap-3 bg-green-500 text-white rounded-lg py-2">
                  <button
                    onClick={handleDecrement}
                    className="w-7 h-7 rounded hover:bg-green-600 transition-colors"
                  >
                    {quantity === 1 ? "x" : "-"}
                  </button>
                  <span className="font-semibold">{quantity}</span>
                  <button
                    onClick={handleIncrement}
                    className="w-7 h-7 rounded hover:bg-green-600 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;

