import React from 'react';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Radiance Face Cream",
      price: 649,
      originalPrice: 799,
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=300&fit=crop",
      unit: "50 g jar",
    },
    {
      id: 2,
      name: "Hydrating Sheet Mask",
      price: 199,
      originalPrice: 249,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=300&fit=crop",
      unit: "Single mask",
    },
    {
      id: 3,
      name: "Luxury Lip Balm",
      price: 299,
      originalPrice: 349,
      image: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=400&h=300&fit=crop",
      unit: "10 g stick",
    },
    {
      id: 4,
      name: "Gentle Face Cleanser",
      price: 399,
      originalPrice: 499,
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=300&fit=crop",
      unit: "100 ml tube",
    },
    {
      id: 5,
      name: "Vitamin C Face Serum",
      price: 899,
      originalPrice: 1099,
      image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=300&fit=crop",
      unit: "30 ml bottle",
    },
    {
      id: 6,
      name: "Nourishing Hair Mask",
      price: 549,
      originalPrice: 699,
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=300&fit=crop",
      unit: "200 g tub",
    },
    {
      id: 7,
      name: "Floral Eau De Parfum",
      price: 1599,
      originalPrice: 1899,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=300&fit=crop",
      unit: "50 ml spray",
    },
    {
      id: 8,
      name: "Ayurvedic Ubtan Powder",
      price: 349,
      originalPrice: 449,
      image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQQCprCKwHfiuJy4vGyAWpy4YR5VFotnOyWI-OiU-s4ej1SKeQBiK4PCx6lR8leNsnAIUOgucG61EckSvwL9RTsmhuEyNSmQU_dhrUGaNYt6Jd_ZVDO4tuidYHwMnVlS0yRyIO6DQ&usqp=CAc",
      unit: "100 g pack",
    },
    {
      id: 9,
      name: "Moisturizing Body Butter",
      price: 499,
      originalPrice: 599,
      image: "https://images.unsplash.com/photo-1585232351009-aa87416fca90?w=400&h=300&fit=crop",
      unit: "200 g jar",
    },
    {
      id: 10,
      name: "Luxury Makeup Compact",
      price: 799,
      originalPrice: 999,
      image: "https://images.unsplash.com/photo-1591360236480-4ed861025fa1?w=400&h=300&fit=crop",
      unit: "Single compact",
    },
    {
      id: 11,
      name: "Under Eye Gel",
      price: 699,
      originalPrice: 849,
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=300&fit=crop",
      unit: "20 ml tube",
    },
    {
      id: 12,
      name: "Luxury Bath Soap Bar",
      price: 249,
      originalPrice: 299,
      image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=400&h=300&fit=crop",
      unit: "150 g bar",
    },
  ];

  return (
    <section className="bg-white py-8 w-full">
      <div className="w-full px-4">

        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-zenfoo-dark">
              Featured Beauty Essentials
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Premium care • Everyday luxury • Trusted quality
            </p>
          </div>

          <button className="text-zenfoo-primary font-semibold hover:text-pink-600 transition-colors duration-200 flex items-center space-x-1">
            <span>View All</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Horizontal Scroll */}
        <div className="relative">
          <div className="flex space-x-4 pb-4 overflow-x-auto scrollbar-hide">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="absolute top-0 right-0 bottom-4 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
