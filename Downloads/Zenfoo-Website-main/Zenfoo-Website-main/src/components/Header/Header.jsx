import React from 'react';
import LocationSelector from './LocationSelector';
import SearchBar from './SearchBar';
import UserActions from './UserActions';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-zenfoo-muted/20 w-full">
      <div className="w-full px-3 sm:px-4">
        <div className="flex flex-wrap items-center py-3 sm:py-4 gap-3 sm:gap-4 w-full">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10">
                {/* <span className="text-white font-bold text-sm">Z</span> */}
               <img src="/Zenfoo.png" alt="ZenFoo Logo" className="w-10 h-10" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-zenfoo-dark">ZenFoo</h1>
            </div>
          </div>

          {/* Location & Delivery */}
          <div className="w-full order-3 sm:order-none sm:w-48 md:w-56">
            <LocationSelector />
          </div>

          {/* Search Bar - Takes maximum space */}
          <div className="w-full order-4 sm:order-none sm:flex-1 min-w-0">
            <SearchBar />
          </div>

          {/* About Us Link */}
          <a
            href="#about-us"
            className="order-2 sm:order-none text-zenfoo-dark hover:text-zenfoo-primary transition-colors duration-200 px-2 sm:px-3 py-2 rounded-lg hover:bg-zenfoo-muted/5 font-medium whitespace-nowrap"
          >
            About Us
          </a>

          {/* User Actions */}
          <div className="ml-auto sm:ml-0 flex-shrink-0">
            <UserActions />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
