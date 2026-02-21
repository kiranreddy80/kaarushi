import React from "react";

const teamMembers = [
  {
    name: "Shaik Darvesh Basha",
    role: "Founder & CEO",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Borra Sai Karthick",
    role: "Director",
    
        image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Shaik Amreen",
    role: "Product & Quality Lead",
image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const AboutUs = () => {
  return (
  <section className="bg-white py-12 sm:py-16 lg:py-20 relative overflow-hidden">
    {/* Big Side Heading */}
<h1 className="hidden md:block absolute -left-2 top-1/2 -translate-y-1/2 
  text-[100px] font-extrabold tracking-widest text-gray-100 select-none">
  ABOUT&nbsp;US
</h1>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-20">
    
        {/* BRAND INFO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
          <div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-zenfoo-dark mb-4">
              Skincare, Delivered in Just 10 Minutes
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              We are a skincare-focused platform committed to delivering
              authentic, dermatologist-approved products straight to your
              doorstep in just <strong>10 minutes</strong>. No compromises,
              no delays — only genuine care for your skin.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-xl">🧴</span>
                <p className="text-gray-700">
                  100% genuine & trusted skincare brands
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xl">⏱️</span>
                <p className="text-gray-700">
                  Ultra-fast 10 minute delivery
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xl">🤝</span>
                <p className="text-gray-700">
                  Trusted by thousands of happy customers
                </p>
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1580870069867-74c57ee1bb07"
              alt="Skincare products"
              className="rounded-2xl shadow-lg w-full h-72 sm:h-96 lg:h-[600px] object-cover"
            />
          </div>
        </div>

        {/* MISSION */}
        <div className="text-center max-w-3xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-semibold text-zenfoo-dark mb-4">
            Our Mission
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to make high-quality skincare accessible,
            trustworthy, and instant. We believe everyone deserves
            healthy skin without waiting days for delivery or worrying
            about authenticity.
          </p>
        </div>

        {/* TEAM */}
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold text-center text-zenfoo-dark mb-12">
            Meet Our Team
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-28 h-28 rounded-full mx-auto object-cover mb-4"
                />
                <h4 className="text-lg font-semibold text-zenfoo-dark">
                  {member.name}
                </h4>
                <p className="text-gray-500 text-sm">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;
