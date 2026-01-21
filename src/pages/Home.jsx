import React, { useState } from 'react';
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import CategoriesGrid from '../components/Categories/CategoriesGrid';
import FeaturedProducts from '../components/Products/FeaturedProducts';
import Sweetcarving from '../components/Products/Sweetcarving';
import BeautyPersonalCare from '../components/Products/BeautyPersonalCare';
import HomeCareSection from '../components/HomeCare/HomeCareSection';
import CategoryShowcase from '../components/CategoryShowcase/CategoryShowcase';
import BrandShowcase from '../components/Brands/BrandShowcase';
import DealsSection from '../components/Deals/DealsSection';
import Footer from '../components/Footer/Footer';
import ComingSoonPopup from '../components/ComingSoon/ComingSoonPopup';
import ElectronicsSection from '../components/Electronics/ElectronicsSection';
import Contact  from '../components/contact/ContactSection';
import TermsPrivacySection from '../components/Terms&privacypolicy/TermsPrivacySection';
import Cooldrink from '../components/Products/snacksAndDrinks';
import RefundPolicy from '../components/refund/RefundPolicy';
import PrivacyPolicy from '../components/privacy/PrivacyPolicy';
import AboutUs from '../components/AboutUs';

const Home = () => {
  const [showComingSoon, setShowComingSoon] = useState(true);

  return (
    <div className="min-h-screen bg-zenfoo-light w-full" style={{ margin: 16, padding: 24 }}>
      {/* Coming Soon Popup */}
      {showComingSoon && <ComingSoonPopup onClose={() => setShowComingSoon(false)} />}
      
      {/* Header Section */}
      <Header />
      
       <AboutUs/>
       <Hero />
      
      
      {/* Categories Grid with Horizontal Scroll */}
      <CategoriesGrid />
      
      {/* Interactive Category Showcase - NEW */}
      <CategoryShowcase />
      
      <ElectronicsSection />
      {/* Featured Products */}
      <FeaturedProducts />
      <Cooldrink />
      
      {/* Brand Showcase - NEW */}
      <BrandShowcase />
      
      {/* Snacks & Drinks Section */}
      <Sweetcarving />
      
      {/* Beauty & Personal Care Section */}
      <BeautyPersonalCare />
      
      {/* PREMIUM Home Care Section */}
      {/* <HomeCareSection /> */}
      
      {/* Deals & Offers Section */}
      <DealsSection />
      <Contact />
      <TermsPrivacySection />
      <PrivacyPolicy />
      <RefundPolicy />
      
      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default Home;