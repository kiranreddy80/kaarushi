import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { getProductDescription } from "../../utils/productDescriptions";

const CategoryShowcase = () => {
  const [activeCategory, setActiveCategory] = useState(1);
  const { addToCart, incrementItem, decrementItem, getItemQuantity } = useCart();

  const categories = [
  {
    id: 1,
    name: "Morning Skincare",
    icon: "✨",
    description: "Fresh glow routine for the morning",
    products: [
      { name: "Vitamin C Face Serum", price: "₹799", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=300&fit=crop" },
      { name: "Hydrating Face Wash", price: "₹349", image: "data:image/webp;base64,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" },
      { name: "Daily Moisturizer", price: "₹499", image: "data:image/webp;base64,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" }
    ],
    color: "from-pink-400 to-rose-400"
  },
  {
    id: 2,
    name: "Evening Beauty Care",
    icon: "🌙",
    description: "Relax & refresh with evening skincare",
    products: [
      { name: "Hair Mask", price: "₹399", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=300&fit=crop" },
      { name: "Aloe Vera Face Mask", price: "₹599", image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=200&h=150&fit=crop" },
      { name: "The Ordinary Kit", price: "₹1299", image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=200&h=150&fit=crop" }
    ],
    color: "from-purple-400 to-pink-400"
  },
  {
    id: 3,
    name: "Weekly Hair & Skin Care",
    icon: "🧴",
    description: "Deep care treatments for the week",
    products: [
      { name: "Nourishing Hair Mask", price: "₹699", image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=200&h=150&fit=crop" },
      { name: "Ayurvedic Ubtan Powder", price: "₹549", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQQCprCKwHfiuJy4vGyAWpy4YR5VFotnOyWI-OiU-s4ej1SKeQBiK4PCx6lR8leNsnAIUOgucG61EckSvwL9RTsmhuEyNSmQU_dhrUGaNYt6Jd_ZVDO4tuidYHwMnVlS0yRyIO6DQ&usqp=CAc" },
      { name: "Body Scrub", price: "₹599", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQbCgm-L3mBPXaAucIyr60COpg4oVPgNaiST6I36tCOS6JE9TuyYR8JPO9KkzZVvNV5x14YnX06Y7IVaHXvsYvnrb08VWFVyQ" }
    ],
    color: "from-green-400 to-teal-400"
  }
];


  const activeData = categories.find((cat) => cat.id === activeCategory);

  return (
    <section className="py-16 w-full bg-gradient-to-br from-gray-50 to-white">
      <div className="w-full px-4 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-zenfoo-dark mb-4">
            Curated <span className="text-zenfoo-primary">Collections</span>
          </h2>
          <p className="text-xl text-zenfoo-muted max-w-2xl mx-auto">
            Smart collections for every occasion. Switch between categories to explore relevant products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Category Selector */}
          <div className="lg:col-span-1 space-y-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`w-full p-6 rounded-2xl text-left transition-all duration-300 ${
                  activeCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg transform scale-105`
                    : 'bg-white text-zenfoo-dark shadow-md hover:shadow-lg'
                }`}
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <h3 className="font-bold text-lg mb-1">{category.name}</h3>
                <p className={`text-sm ${
                  activeCategory === category.id ? 'text-white/90' : 'text-zenfoo-muted'
                }`}>
                  {category.description}
                </p>
              </button>
            ))}
          </div>

          {/* Products Showcase */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl p-8 h-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeData.products.map((product, index) => {
                  const cartProduct = { ...product, unit: "1 item" };
                  const productKey = `${cartProduct.name}__${cartProduct.unit}`;
                  const quantity = getItemQuantity(cartProduct);
                  const productDescription =
                    product.description || getProductDescription(product.name, cartProduct.unit);

                  return (
                  <div key={index} className="text-center group">
                    <div className="relative bg-gray-100 rounded-2xl overflow-hidden mb-4 aspect-square">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="font-semibold text-zenfoo-dark mb-1">{product.name}</h4>
                    <p className="text-xs text-zenfoo-muted mb-1 line-clamp-2 min-h-8">
                      {productDescription}
                    </p>
                    <p className="text-zenfoo-primary font-bold">{product.price}</p>
                    {quantity === 0 ? (
                      <button
                        onClick={() => addToCart(cartProduct)}
                        className="mt-3 bg-zenfoo-primary text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors"
                      >
                        Add to Cart
                      </button>
                    ) : (
                      <div className="mt-3 inline-flex items-center gap-2 bg-zenfoo-primary text-white px-3 py-2 rounded-lg text-sm">
                        <button onClick={() => decrementItem(productKey)}>{quantity === 1 ? "x" : "-"}</button>
                        <span>{quantity}</span>
                        <button onClick={() => incrementItem(productKey)}>+</button>
                      </div>
                    )}
                  </div>
                )})}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
