// import React from 'react';
// import ProductCard from '../Products/ProductCard';
// import Crab from '../../assets/crab.jpg';
// import fish from '../../assets/fish.jpg';
// import mutton from '../../assets/mutton.jpg';
// import prawns from '../../assets/prawns.jpg';
// import drumsticks from '../../assets/drumstick.jpg';

// const FreshMeat = () => {
//   const meatProducts = [
//     {
//       id: 1,
//       name: "Fresh Chicken Breast",
//       price: 299,
//       originalPrice: 349,
//       image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop",
//       unit: "500g pack"
//     },
//     {
//       id: 2,
//       name: "Farm Fresh Eggs",
//       price: 89,
//       originalPrice: 99,
//       image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop",
//       unit: "Dozen (12 pieces)"
//     },
//     {
//       id: 3,
//       name: "Fresh Salmon Fillet",
//       price: 599,
//       originalPrice: 699,
//       image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop",
//       unit: "300g fillet"
//     },
//     {
//       id: 4,
//       name: "Goat Mutton",
//       price: 699,
//       originalPrice: 799,
//       image: mutton,
//       unit: "1kg pack"
//     },
//     {
//       id: 5,
//       name: "Prawns (Jumbo)",
//       price: 449,
//       originalPrice: 499,
//       image: prawns,
//       unit: "250g pack"
//     },
//     {
//       id: 6,
//       name: "Chicken Drumsticks",
//       price: 249,
//       originalPrice: 299,
//       image: drumsticks,
//       unit: "500g pack"
//     },
//     {
//       id: 7,
//       name: "Fresh Fish (Rohu)",
//       price: 399,
//       originalPrice: 449,
//       image: fish,
//       unit: "Whole fish ~800g"
//     },
//     {
//       id: 8,
//       name: "Turkey Breast",
//       price: 549,
//       originalPrice: 649,
//       image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?w=400&h=300&fit=crop",
//       unit: "500g pack"
//     },
   
//     {
//       id: 11,
//       name: "Crab (Live)",
//       price: 999,
//       originalPrice: 1199,
//       image: Crab,
//       unit: "1kg (3-4 pieces)"
//     },
//     {
//       id: 12,
//       name: "Minced Chicken",
//       price: 279,
//       originalPrice: 329,
//       image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop",
//       unit: "500g pack"
//     }
//   ];

//   return (
//     <section className="bg-white py-8 w-full">
//       <div className="w-full px-4">
//         {/* Section Header */}
//         <div className="flex items-center justify-between mb-6">
//           <div>
//             <h2 className="text-2xl font-bold text-zenfoo-dark">
//               Fresh Meat & Seafood
//             </h2>
//             <p className="text-sm text-gray-600 mt-1">Premium quality, hygienically packed</p>
//           </div>
//           <button className="text-zenfoo-primary font-semibold hover:text-green-600 transition-colors duration-200 flex items-center space-x-1">
//             <span>View All</span>
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//             </svg>
//           </button>
//         </div>

       

//         {/* Horizontal Scroll Container */}
//         <div className="relative">
//           <div className="flex space-x-4 pb-4 overflow-x-auto scrollbar-hide">
//             {meatProducts.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//           <div className="absolute top-0 right-0 bottom-4 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FreshMeat;

import React from 'react';
import ProductCard from '../Products/ProductCard';

const FreshMeat = () => {
  const beautyProducts = [
    {
      id: 1,
      name: "Hydrating Face Serum",
      price: 899,
      originalPrice: 1099,
      image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=300&fit=crop",
      unit: "30 ml bottle",
    },
    {
      id: 2,
      name: "Luxury Matte Lipstick",
      price: 599,
      originalPrice: 749,
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=300&fit=crop",
      unit: "Single shade",
    },
    {
      id: 3,
      name: "Herbal Face Cleanser",
      price: 349,
      originalPrice: 449,
      image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400&h=300&fit=crop",
      unit: "100 ml tube",
    },
    {
      id: 4,
      name: "Nourishing Hair Oil",
      price: 499,
      originalPrice: 599,
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=300&fit=crop",
      unit: "200 ml bottle",
    },
    {
      id: 5,
      name: "Perfume Eau De Parfum",
      price: 1499,
      originalPrice: 1799,
      image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=300&fit=crop",
      unit: "50 ml spray",
    },
    {
      id: 6,
      name: "Moisturizing Body Lotion",
      price: 399,
      originalPrice: 499,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRID-1fjco7DltXsQKT5tMSYL9SXJvnjzPe46Yv5c9Hqou8ZYwOYsv63p3HGPz-6SZo-XnnQWQS_RL76Te1sHIE0S4Dq0ujzOqEwDHlLK-qL0U-gl28IfmywLs",
      unit: "200 ml pump",
    },
    {
      id: 7,
      name: "Professional Makeup Brush Set",
      price: 999,
      originalPrice: 1299,
      image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=300&fit=crop",
      unit: "7-piece set",
    },
    {
      id: 8,
      name: "Luxury Bath Essentials",
      price: 799,
      originalPrice: 999,
      image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=400&h=300&fit=crop",
      unit: "Gift combo",
    },
    {
      id: 9,
      name: "Baby Care Gentle Lotion",
      price: 329,
      originalPrice: 399,
      image: "https://images.unsplash.com/photo-1581804928342-4e3405e39c91?w=400&h=300&fit=crop",
      unit: "150 ml bottle",
    },
    {
      id: 10,
      name: "Under Eye Repair Cream",
      price: 699,
      originalPrice: 849,
      image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=300&fit=crop",
      unit: "20 g jar",
    },
  ];

  return (
    <section className="bg-white py-8 w-full">
      <div className="w-full px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-zenfoo-dark">
              Beauty & Self Care Picks
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Premium beauty essentials for everyday elegance
            </p>
          </div>
          <button className="text-zenfoo-primary font-semibold hover:text-pink-600 transition-colors duration-200 flex items-center space-x-1">
            <span>View All</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Horizontal Scroll */}
        <div className="relative">
          <div className="flex space-x-4 pb-4 overflow-x-auto scrollbar-hide">
            {beautyProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="absolute top-0 right-0 bottom-4 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default FreshMeat;
