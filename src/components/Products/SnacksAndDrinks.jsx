// import React from 'react';
// import ProductCard from './ProductCard';
// import goodday from '../../assets/goodday.jpg';
// import kurkure from '../../assets/kurkure.jpg';
// import redbul from '../../assets/redbul.jpg';
// import orange from '../../assets/orange juice.jpg';


// const SnacksAndDrinks = () => {
//   const snacksAndDrinks = [
//     {
//       id: 1,
//       name: "Lays Classic Salted",
//       price: 20,
//       originalPrice: 25,
//       image: "https://images.unsplash.com/photo-1613919113640-25732ec5e61f?w=400&h=300&fit=crop",
//       unit: "52 g"
//     },
//     {
//       id: 2,
//       name: "Kurkure Masala Munch",
//       price: 20,
//       originalPrice: 25,
//       image: kurkure,
//       unit: "60 g"
//     },
    
//     {
//       id: 4,
//       name: "Good Day Butter Cookies",
//       price: 25,
//       originalPrice: 30,
//       image: goodday,
//       unit: "100 g"
//     },
//     {
//       id: 5,
//       name: "Coca-Cola",
//       price: 40,
//       originalPrice: 45,
//       image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop",
//       unit: "750 ml"
//     },
//     {
//       id: 6,
//       name: "Pepsi",
//       price: 40,
//       originalPrice: 45,
//       image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop",
//       unit: "750 ml"
//     },
//     {
//       id: 7,
//       name: "Minute Maid Orange Juice",
//       price: 110,
//       originalPrice: 120,
//       image: orange,
//       unit: "1 L"
//     },
//     {
//       id: 8,
//       name: "Red Bull Energy Drink",
//       price: 115,
//       originalPrice: 125,
//       image: redbul,
//       unit: "250 ml"
//     },
//     {
//       id: 3,
//       name: "Oreo Cookies",
//       price: 25,
//       originalPrice: 30,
//       image: "https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
//       unit: "120g"
//     },
//     {
//       id: 4,
//       name: "Bourbon Biscuits",
//       price: 20,
//       originalPrice: 25,
//       image: "https://images.pexels.com/photos/890577/pexels-photo-890577.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
//       unit: "100g"
//     },
//     {
//       id: 5,
//       name: "Dark Fantasy Cookies",
//       price: 35,
//       originalPrice: 40,
//       image: "https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
//       unit: "75g"
//     },{
//       id: 3,
//       name: "Hide & Seek Biscuits",
//       price: 30,
//       originalPrice: 35,
//       image: "https://images.unsplash.com/photo-1604908554139-59a7c94d7b45?w=400&h=300&fit=crop",
//       unit: "100 g"
//     }
//   ];

//   return (
//     <section className="bg-white py-8 w-full">
//       <div className="w-full px-4">

//         {/* Section Header */}
//         <div className="flex items-center justify-between mb-6">
//           <div>
//             <h2 className="text-2xl font-bold text-zenfoo-dark">
//               Snacks & Drinks
//             </h2>
//             <p className="text-sm text-gray-500 mt-1">
//               Quick bites • Refreshing drinks • Anytime cravings
//             </p>
//           </div>

//           <button className="text-orange-600 font-semibold hover:text-orange-700 transition flex items-center space-x-1">
//             <span>View All</span>
//             <svg
//               className="w-4 h-4"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//             </svg>
//           </button>
//         </div>

//         {/* Horizontal Scroll */}
//         <div className="relative">
//           <div className="flex space-x-4 pb-4 overflow-x-auto scrollbar-hide">
//             {snacksAndDrinks.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>

//           {/* Right Fade */}
//           <div className="absolute top-0 right-0 bottom-4 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none" />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SnacksAndDrinks;

import React from 'react';
import ProductCard from './ProductCard';

const BeautyEssentials = () => {
  const beautyProducts = [
    {
      id: 1,
      name: "Luxury Face Wash",
      price: 349,
      originalPrice: 449,
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=300&fit=crop",
      unit: "100 ml",
    },
    {
      id: 2,
      name: "Matte Finish Lipstick",
      price: 599,
      originalPrice: 749,
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=300&fit=crop",
      unit: "Single shade",
    },
    {
      id: 3,
      name: "Nourishing Hair Shampoo",
      price: 499,
      originalPrice: 599,
      image: "data:image/webp;base64,UklGRigRAABXRUJQVlA4IBwRAAAwPgCdASqOAI4APlkmj0WjoiET+gacOAWEoAzMkBEvyY+Ve5fy9vA+3/uPVn/a92V5lf2q9X/01/4D0jOpw9Gvpi/K3ujPhX5RPhkta4v6+Pw/W7/M+A/yX1AvZX+v8UXcNAD/PP7T/p/7t47+qD4N81v06/3Hhlfaf9h7Bf9B/qfou/VvoS+r/2o+Ar9dv+3653sn/cX2YP27b4EL1SgEFCpBodfkavb0CFFLVP+oYIDQrNUP1qp7bNOo39q3PTTX4jyamWTEKSRd/qUic4+lsJqHmrWnxflhHnNgyZJkIpK7B6k009aGPN9E9zOb7/gibwvEsDF6JhiTOQ3+9wf/xpuT3DFHDRyH4pHIZezsA6jytFwOy0tLTX5vgfvML53DuVthFwLaVW+fuxIL7nJLwBvWR7334bQ6ZoPFq3pjlnINFnfCGeNHa9CJCF3RZP0J+m0odo6ZAuU8zaj17e0lH28O6AQqmpuEz78yfq7opS+8y091DzZtYc/a/0ntcst3EfeUpUgKP/cC5IQKlr+f6tv8KWjfEK0Pb55fy8qxCh2hY/tkGgRIWqtSDFBA8pvu5SS3sbcTlrLJPe2n/7313NOBKgHzhkqqIZW5U8hsE5vmT2BXxKwol0de5S38eFz3zoJ6VzU8nndOSCjnkR2rXbG6UOJtDKEfuAD+/eadjSfoe8CYeavVenP7OaHGS34fT04+EwoFqiJh2l/eoznQ4fz1//2sPPZ4x92Iwb+YRvVQrgvTr/CKLncD8341pKtPAitUwLKwr8jLdwPw4Bjqe0WXRNAKZQuHeaeUEe8CWWbyVbk37DthP67y1MISg3/bsK2dMJzywV/XcgN6HlwYaQsNxAQustv9acPdF8sAlXyomkyxDTWgDJ+MoBs61+0OiRCd6enm54c024eAq4iB7HoCNLpmHsEZSu+b2vp02Tx1/4T/zmxfPqnU/uKd7lEVewAb41z03caOkV9f2Qv/BwbDp/7uuvBHvSmKgCsHkFhmc5ptCKcNZuG/ATdAaf6YaiDN0mi1YjGEqn/otkOEcriEC1XnwfjixZMLsHYoFVBBItZeKy1g5ihds2CZOsoh19aikI+/UhP+aYM0kfqaQtkNAazztANGWcmgC0qpmecuHYrTSM7oj4mH7bkocg9PxEceTSqt+ZV48j9XQqXNKEeAMOb1IEOQsY1r6+9i7GS9xavlkloEYSBFkzOpXMe83iZRuF2myOHSf3zZk9djsaJ+CDnRcprrFvn7gf7tFtUworC+qiUXs+TPCPreoVAOQyKzUX+e5At+UWIOwdhG3Bc4uFtyRrjevby+VeDLIoDWjfzVU/teasJaVr1+oE40oBo4276fJVlpPw441o9C2Ojx7/yctdTs7PEYRyJ8pEFS5WRM6c2iAewjoKZSDpIAq+kftvD9oBKy1fAX2NVUm3ora342HccdJ47c72KPDfs8+Pb7DWIbWeUOeiJHsSFI6nGqm5DKPskBVrty6HRcO7EuUL4ZyNCsbctS5e6T0HIikeXNFYTdK6znr1I+NU7us4+OSEvzPAu3LNWu/xkfCq4HcQstHZvEyJTv70H9+I/m+56lzCoI9+LFF68Czps1ABwAzu2LZUJ1XisXQDVjaozfZmpWiQL7uTgWQEHhLAY7kT+7uqEB8G0N/bZy6HNy3QorxnMYLYunaEDpX/O/uPg5CvyJCcdZ8IgtjrqQXT1WvJdJR9k1MOKPe4cDO1rF0OazeOOD532ruRP7CWxXsKuHVtyhRJG3h7AhAZNYFWTH/aCAztff7Y2R/qGEbY3Sw9Iu4DzwBsmgghT2See52MChCB2gtzR5Utbi/nYc5h4kgbzSYxxyC5nfWhYH1guTrgMjk5b2lkzPYbuKnDCYoJWTg0HEZfI4Z8dlmzNSqAEGf1tPBDmfnQ7IfivNaMyB/e1f+dn3f1J+BtM307EyScM794YxcmvLuAo4UevUJmvokB7jomR1tpFwGatXD9G+G9SaCWkkF9ZANB27m5ICQ/MuhCeP95elEmusUaVmRr2nw/Fhoclkf6TSSvcUtdCkcPQ4QI9tKMkkiln5yLx6ndMC/UsWn+euEasEBrqyaS+Aee7Yi8xDd3OdQD/6Aln/E1H2mB1V30g7MFkyrVMkpdJd40/Sax//2YgJD7wOOmpdQY/FqLQ9Drx0r6+nQDH8cACubocBO7xf8RQH+wkZ7XhxuCW2PAIU1hb4xsrein/TWSIDMDz1jO4FA/zktyynFLdB5FzCGwR/Y1e100Ow4ZYkpYXHVKbVBVSudf99WSIp8WetGrDaoP8GhSWxydIzhbI840s2DGFUFu8+Sb61kD50+4mYF6XxwjdN36KYsanPLQNE9G4fE7g2752gh9E0dJWBeli1+ZJGK3DS/9xrXEJSMq0ep1OH/JV++9g+Iyx16eX7Jlp03sZz/1cDhuXiP3FiIbrSIBcz7I5qzRGmnTY4bt+uAHPy9xixSYmXUhw8RG+3Z54gcXBMTiEegfcRHfXiZR4y6t4CLaT5Zn/g40AeAbZ/anzEVdfr7POt90T5aIOiNydqWfpDYiVuXweZgu0hd/hrIJfbJgvF+a1pSPNnQ+PeI5LtgzlK42AJ7I7VVdAYL/VWq1AHsi/WQPe543qiLX4L3kg+u92QmQrmZvpw8zfO5t1gvP674lpQ2/QNHi+iNlWoDrLBGhaexnVD5q7WeCJoBBxgbJrKcAC39nIWLptDltvuAWifQHMioGjJI11WdIIgSQtOVMt5pn9UcHb1Y3hLSdgR5qCd7TsFRJ0bPaZlcl+JnlI8ckj2hBhw6Eky1PuC/ChG5h1F3KqCOQDRYE44JMKE7rrNpl5vvz/Jbv/LojLlwMPyBl5pxm4LwSif7Asp+XX5mxOFhB28Wf+iJKJjzw1iiuswwhNyqUScisrb8Vhmdpch7MfKSfcKukhu//lfoEDNuUvYFn5mxkgJ+HS+LqIdpsJYrA4WUNBRsw3MS6hEZUoG0kuOXeDtUS0Amepp0Zwu9RjFkiN0yL625Mv3MXpHJcvjhp4/UWEhu543r3TucUFdTdwPZVrVk9lnu+CykUUXbW3D5UJniCCsE26a5XTsUVpMU//U0SsKRiD0nBtkenGm7wRkn66yACQ9cbIUbjPMGrmR84D4ZvzosHLgL2/t3xuBJAolmK1U2lUP+lxG8uTexo4+Z7Jf3PJ/Ewp/wM0IHdUaZy5pOh9FiY8ht3+HnLd35p8xgPY39wDoIxD+eQaluDTiIQ1jLeVwWRK3ZXUl67w7B2QnBvCv5Q6OFMSACH788k79z5mZXy6ROx65o36AIWvSbi/6N9XlRnKGrPDkEiuZPowR1LBOHxwUrNit4hZl+HUklWcq7ba67ncWzi4SV7t/GVKVoE/2wzfVlHdoZkvWVtIkLC6N9Xg8/Le5cXkqJ6ulassDKDgYS52lC9HKlQZ7eumH9mFwWRgjM8LJUKbh/tkQ0U6luB9cWAwUUPVG/u07xNZ2V8zFz6gsvMib0n578g1oBoxVrwXxFuq0DDymHePhZzeX9uyTse7ul/+5qnQGVssyX795lVRKlt3buJ0h0wccMrhgY5EAJKtVsc3krpvC39ZhSXXlcS8BWd5FjxmVbGxGT8kfkl0VmyIRCW+asvYeuSiIbdnonRoYemaKaNZGF65J+Q/Mg4tgy8q1zIeFW7T4G1HqlUCHmJOljuY4+U4SUfPEB/9Ut6TekNyt8pKd3rVXM64FEbi+G7Hd3pZr4spMhIaxY8EyStibFYl1WWymf/kUgWv0VU/u4wJwk8vhpZCit4SmMZlFFRnL5MvWHbOsVl3W0yrfXDtA35BstJQEGp8eNkBmcdcc1o9pW7+lvhBJMJ1uHl7Yr/L0I300kvUlHTrZIMr/PXvH+GvCKZaBArXomoNCxI6zzIP5WZo0i7svoR1BMaCXIxWWlQiMIW51PVqT5HAmMFlhp0t81eyEzhUqxLfwYFN/z/1usbeKMdEQwNhqXYycfw9YZ6Wvouu2zN1bZOjChf7VMNRYSJ+Hjv2HDyJMHIV32aUUDS/7k2gde4yITigf2bhfYFjNgebv726Lo14q6ReP5IxEMFhUELDZmYZ0nO2i6Mz3PK9lFC0vBBv0UieAiVIrG4ZNv09hPnEh6hoyKd1JN4aonK/aF8RXAvHNITFvBOzYEpW7yUxt6F129yDtywwd1jM9OwWBl689bCrsA5JQsVgWivy/5psedLnei9/kJxJF8UCM9mk4kr5l5hh8EYHZJfufKkq+hgpETqY7qGfJzZTGuFtjibIZ7QpKISlniz+ic5c35fe3jt0WEUrHRzI6pHxmpgWRk/LtA1WnMsc54uWirxxEvj3ruLRlU0x2B8z+6VbjGiDH5Nkcc9htB+g86J/56zot0/KwFShgYgy51sdNSQbcucdgDg7CI1WNq1fehx1hauZ5P70GacS+l9Lx9u8Lihe3ErIDvDypcRe/6sYvLtX5/aNLCBMjrRLqp3CMgCG24m6thzxoj7deT9GRIESY3RvYr7FXFEAJLPJs5w2RLcHGtO53BdwgCPsln9z4u5u0U9GNQsqKeRSnJUnZz8SDoFYJ0cyInhDTRBVyMbArjdqtJ9GN5nO3/9xQQgAOkfSE9rQ0CbcnRcUCm8E0ke1VYfd8lvyPnyVLtbb2GirpRtzFXe51kyi4riIFkL/B6IkdBakbO/YpSWO3LUHTf4TkLN3UjhjrBGlw561iUQmNFYRkn/KQcGGXzTpBSTG9oxwOQa0VKUzxdYUw6UUAu9eFsn13pUn9AAYmY1eyyeav2Z5FpwcbE/G9daTaBHP9Fy/GK5+c74nwdCPAndeDSHXvgbBHCoCrieQKDYCSEj4uClX4dfJ6Ge/4Z1xHSO1W1/joihCvUlwaxc0tYpvxTk9JNJKEeqI62gXxxoun908v146btzV9jIyDJvADN3EF8XVClO7gbUCQO2wKphDw1MhOmKfj3kpxlIB0ByxzRAPyL4nYJMSe33H5HgYNzLTxjaVQngRh9Y54zFOExf0xYsg8tx3tHV64/wYL7fOmLo8PlJZZG96cV0F8a8cW3ENmTOoy+Cm7S7ilq73/Q4qa63Efc2fEp5Ma2voArvnc/ufyCfXCIER+d7CjCHAJp9eQhiPUUw/+ibIr7+gbfZexIXCjoPXtrU8lhCmNbi6Oi92f2q/HqcZLogBdq0aLk+tj5mnVIrGYlOBeMrsVRJlZXkKazovu72IOZlXHaVgj8LLSoOOx/Lzb5kj9SLtzQTsqXCjD1BOa+2CnBqKUwEacai4i3/3Gb9CKZeyZq7pIUSVdJ+NXkvr5N1UzKStoVB/oXCyhOSeUFE69Pit5Y0OFluUD7Taf9Svbvu6/n2wIT1Z50t0GIz1dc2vv4bO2pEWdO0puJjbHy28gGJQYeQCG1oitp6JdRTOIf+Fkc/PrO4u2UdVvHdAXWLfNCp2jNufQ0m5rRDWdWnXsTVbR1elhAr1AwSjTNQIO3AysHRdGdoTnDsRFirhpooYKqq+Fy11+jaWzwletkdZXWfMKCnhKB8yXHGZKQY1arAICYlznxL+JYgUJgbHC3hDPpRB0SkddonQI1kSU6eOOCko5SqIJuic7d4xeVKiu2jEnNaiZBzx4kkARM9JzCr3ypFtmvoKiDDL70En85N/UYD2rrWGwnwThYVIpoafQaM4S8OyHCIpFNiMJ9pZfYJB43ZilIv0/+r8OmVUXTUBe33wsgG7hOWTf2Bx0ZsppS/pwtndsamwgNYIQKdU7vHp09Bbh9bP+J7V0lbjtr+Uh9lfZy4rVY2QnEdwvQrTPB9Mxq3trySz7q1N30jqzSnGoJDpnR6f8xTQaLIxvHihwb6AAAAA=",
      unit: "250 ml",
    },
    {
      id: 4,
      name: "Hydrating Body Lotion",
      price: 399,
      originalPrice: 499,
      image: "https://images.unsplash.com/photo-1585232351009-aa87416fca90?w=400&h=300&fit=crop",
      unit: "200 ml",
    },
    {
      id: 5,
      name: "Floral Eau De Parfum",
      price: 1599,
      originalPrice: 1899,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=300&fit=crop",
      unit: "50 ml",
    },
    {
      id: 6,
      name: "Ayurvedic Face Ubtan",
      price: 349,
      originalPrice: 449,
      image: "https://images.unsplash.com/photo-1621961458348-f013d219b50c?w=400&h=300&fit=crop",
      unit: "100 g",
    },
    {
      id: 7,
      name: "Under Eye Repair Cream",
      price: 699,
      originalPrice: 849,
      image: "data:image/webp;base64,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",
      unit: "20 g",
    },
    {
      id: 8,
      name: "Luxury Bath Soap",
      price: 249,
      originalPrice: 299,
      image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=400&h=300&fit=crop",
      unit: "150 g",
    },
    {
      id: 9,
      name: "Makeup Compact Powder",
      price: 799,
      originalPrice: 999,
      image: "https://images.unsplash.com/photo-1591360236480-4ed861025fa1?w=400&h=300&fit=crop",
      unit: "Single compact",
    },
    {
      id: 10,
      name: "Professional Makeup Brush",
      price: 299,
      originalPrice: 399,
      image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=300&fit=crop",
      unit: "1 pc",
    },
  ];

  return (
    <section className="bg-white py-8 w-full">
      <div className="w-full px-4">

        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-zenfoo-dark">
              Beauty Essentials
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Everyday beauty • Premium care • Trusted quality
            </p>
          </div>

          <button className="text-zenfoo-primary font-semibold hover:text-pink-600 transition flex items-center space-x-1">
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
            {beautyProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="absolute top-0 right-0 bottom-4 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default BeautyEssentials;
