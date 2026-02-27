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
    <section
      id="about-us"
      className="relative overflow-hidden bg-gradient-to-b from-[#F7F3EF] via-white to-[#F1F6F9] py-14 sm:py-18 lg:py-22"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 right-6 h-56 w-56 rounded-full bg-[#E7F0F6] blur-3xl opacity-70" />
        <div className="absolute -bottom-28 left-6 h-72 w-72 rounded-full bg-[#FCEAD8] blur-3xl opacity-60" />
      </div>

      {/* Big Side Heading */}
      <h1 className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 text-[110px] font-extrabold tracking-[0.2em] text-gray-200 select-none">
        ABOUT&nbsp;US
      </h1>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-20">
        {/* BRAND INFO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="bg-white/90 backdrop-blur rounded-3xl border border-gray-200 shadow-xl p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1E2A2F] text-white text-xs tracking-widest px-3 py-1 mb-4">
              ABOUT US
            </div>
     
            <h2 className="text-3xl md:text-4xl font-extrabold text-zenfoo-dark mb-4 leading-tight">
              Skincare, Delivered in Just 10 Minutes
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              We are a skincare-focused platform committed to delivering
              authentic, dermatologist-approved products straight to your
              doorstep in just <strong>10 minutes</strong>. No compromises,
              no delays � only genuine care for your skin.
            </p>
 <p>This website is operated by zenfoo product pvt ltd</p>
 <br></br>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#F7F7F2] border border-gray-200 p-4">
                <p className="text-sm font-semibold text-zenfoo-dark">Genuine Brands</p>
                <p className="text-xs text-gray-600">Verified partners only</p>
              </div>
              <div className="rounded-2xl bg-[#F7F7F2] border border-gray-200 p-4">
                <p className="text-sm font-semibold text-zenfoo-dark">10-Min Delivery</p>
                <p className="text-xs text-gray-600">Fast, consistent, local</p>
              </div>
              <div className="rounded-2xl bg-[#F7F7F2] border border-gray-200 p-4">
                <p className="text-sm font-semibold text-zenfoo-dark">Loved by Many</p>
                <p className="text-xs text-gray-600">Thousands of customers</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl border border-gray-200 bg-white/60" />
            <img
              src="https://images.unsplash.com/photo-1580870069867-74c57ee1bb07"
              alt="Skincare products"
              className="relative rounded-3xl shadow-2xl w-full h-72 sm:h-96 lg:h-[560px] object-cover"
            />
          </div>
        </div>

        {/* MISSION */}
        <div className="text-center max-w-3xl mx-auto bg-[#1E2A2F] text-white rounded-3xl px-6 py-10 sm:px-10">
          <h3 className="text-2xl md:text-3xl font-semibold mb-4">
            Our Mission
          </h3>
          <p className="text-white/85 leading-relaxed">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 text-center hover:-translate-y-1 hover:shadow-xl transition"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-28 h-28 rounded-full mx-auto object-cover mb-4 ring-4 ring-[#F1F6F9]"
                />
                <h4 className="text-lg font-semibold text-zenfoo-dark">
                  {member.name}
                </h4>
                <p className="text-gray-600 text-sm">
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
