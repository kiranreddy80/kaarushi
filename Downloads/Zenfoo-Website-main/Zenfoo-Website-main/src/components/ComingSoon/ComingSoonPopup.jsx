import React, { useEffect, useState } from "react";

const ComingSoonPopup = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  const closePopup = () => {
    setIsVisible(false);
    if (onClose) {
      onClose();
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closePopup();
    }
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closePopup();
      }
    };

    if (isVisible) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md p-3 sm:p-4 flex items-center justify-center"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-4xl w-full mx-auto transform animate-scale-in overflow-hidden flex flex-col md:flex-row max-h-[92vh]">
        <div className="md:w-2/5 bg-gradient-to-br from-zenfoo-primary to-green-600 p-5 sm:p-8 text-white relative overflow-hidden shrink-0">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full" />
            <div className="absolute bottom-8 right-6 w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-32 sm:h-32 bg-white rounded-full" />
          </div>

          <button
            onClick={closePopup}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm z-10"
            aria-label="Close popup"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/30 mb-4 sm:mb-6">
              <span className="text-3xl sm:text-4xl">NEW</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">Coming Soon</h1>
            <p className="text-white/90 text-base sm:text-lg mb-5 sm:mb-6">Get ready for something amazing</p>

            <div className="w-full max-w-xs">
              <div className="flex justify-between text-sm mb-2">
                <span>Launch Progress</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-white/30 rounded-full h-2">
                <div className="bg-white h-2 rounded-full transition-all duration-1000" style={{ width: "85%" }} />
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex space-x-2">
              <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse" />
              <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
              <div className="w-3 h-3 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
            </div>
          </div>
        </div>

        <div className="md:w-3/5 p-4 sm:p-6 md:p-8 flex flex-col overflow-y-auto">
          <div className="mb-5 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-zenfoo-dark mb-2">Something Extraordinary Is Coming</h2>
            <p className="text-sm sm:text-base text-zenfoo-muted">
              We are working hard to bring you an incredible new experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
            {[
              { title: "Fast Delivery", detail: "10-15 mins", bg: "bg-blue-50", iconBg: "bg-zenfoo-primary/10", icon: "FD" },
              { title: "Smart Features", detail: "AI Powered", bg: "bg-green-50", iconBg: "bg-green-500/10", icon: "AI" },
              { title: "Premium Quality", detail: "Best Products", bg: "bg-purple-50", iconBg: "bg-purple-500/10", icon: "PQ" },
              { title: "New Experience", detail: "Revolutionary", bg: "bg-orange-50", iconBg: "bg-orange-500/10", icon: "NX" },
            ].map((feature) => (
              <div key={feature.title} className={`flex items-center space-x-3 p-3 rounded-xl ${feature.bg}`}>
                <div className={`w-10 h-10 ${feature.iconBg} rounded-xl flex items-center justify-center text-xs font-bold text-zenfoo-dark`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-zenfoo-dark text-sm">{feature.title}</h3>
                  <p className="text-xs text-zenfoo-muted">{feature.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <p className="text-zenfoo-muted text-sm leading-relaxed">
              We are crafting a revolutionary grocery shopping experience that will transform how you shop for daily essentials.
            </p>
          </div>

          <div className="mb-6">
            <p className="text-sm font-semibold text-zenfoo-dark mb-3">Get notified when we launch</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-zenfoo-primary focus:ring-2 focus:ring-zenfoo-primary/20 transition-all duration-200 text-sm"
              />
              <button className="bg-zenfoo-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors duration-200 shadow-lg hover:shadow-xl whitespace-nowrap text-sm">
                Notify Me
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-auto">
            <button
              onClick={closePopup}
              className="flex-1 bg-gray-100 text-zenfoo-dark py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors duration-200 border border-gray-300 text-sm"
            >
              Continue Shopping
            </button>
            <button
              onClick={closePopup}
              className="flex-1 bg-zenfoo-primary text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors duration-200 shadow-lg hover:shadow-xl text-sm"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  ); jhj
};

export default ComingSoonPopup;
