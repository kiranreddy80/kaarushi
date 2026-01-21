import React from 'react';
import CategoryCard from './CategoryCard';

const CategoriesGrid = () => {
const categories = [
  {
    id: 1,
    name: "Skincare",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Makeup",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Hair Care",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Ayurvedic Beauty",
    image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Fragrances",
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Personal Care",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop",
  },
  {
    id: 7,
    name: "Beauty Tools",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=300&fit=crop",
  },
  {
    id: 8,
    name: "Bath & Body",
    image: "data:image/webp;base64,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",
  },
  {
    id: 9,
    name: "Luxury Combos",
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=400&h=300&fit=crop",
  },
  {
    id: 10,
    name: "Baby & Mom Care",
    image: "data:image/webp;base64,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",
  },
];



  return (
    <section className="bg-white py-8 w-full">
      <div className="w-full px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-zenfoo-dark">
            Popular Categories
          </h2>
          <button className="text-zenfoo-primary font-semibold hover:text-green-600 transition-colors duration-200 flex items-center space-x-1">
            <span>View All</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="relative">
          <div className="flex space-x-4 pb-4 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        
        </div>
      </div>
    </section>
  );
};

export default CategoriesGrid;