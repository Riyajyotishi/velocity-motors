import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyBottomBar from './components/StickyBottomBar';
import TestDriveModal from './components/TestDriveModal';

import Home from './pages/Home';
import About from './pages/About';
import BuyCars from './pages/BuyCars';
import SellCar from './pages/SellCar';
import BrandsPage from './pages/BrandsPage';
import BrandDetails from './pages/BrandDetails';
import CategoryPage from './pages/CategoryPage';
import VehicleDetails from './pages/VehicleDetails';
import CompareCars from './pages/CompareCars';
import FinancePage from './pages/FinancePage';
import InsurancePage from './pages/InsurancePage';
import EmiCalculatorPage from './pages/EmiCalculatorPage';
import ServicesPage from './pages/ServicesPage';
import BookServicePage from './pages/BookServicePage';
import OffersPage from './pages/OffersPage';
import GalleryPage from './pages/GalleryPage';
import ReviewsPage from './pages/ReviewsPage';
import BlogsPage from './pages/BlogsPage';
import SingleBlog from './pages/SingleBlog';
import FaqsPage from './pages/FaqsPage';
import ContactPage from './pages/ContactPage';
import BookTestDrivePage from './pages/BookTestDrivePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

// Scroll To Top on Route Navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [testDriveModalOpen, setTestDriveModalOpen] = useState(false);
  const [selectedCarForDrive, setSelectedCarForDrive] = useState(null);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleOpenTestDrive = (car = null) => {
    setSelectedCarForDrive(car);
    setTestDriveModalOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#050B14] text-[#B8C2CC] selection:bg-[#00B8FF] selection:text-[#050B14]">
        
        {/* Navbar */}
        <Navbar onOpenTestDrive={handleOpenTestDrive} />

        {/* Page Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home onOpenTestDrive={handleOpenTestDrive} />} />
            <Route path="/about" element={<About />} />
            <Route path="/buy-cars" element={<BuyCars onOpenTestDrive={handleOpenTestDrive} />} />
            <Route path="/sell-car" element={<SellCar />} />
            <Route path="/brands" element={<BrandsPage />} />
            <Route path="/brands/:brandId" element={<BrandDetails onOpenTestDrive={handleOpenTestDrive} />} />
            <Route path="/category/:categorySlug" element={<CategoryPage onOpenTestDrive={handleOpenTestDrive} />} />
            <Route path="/cars/:carId" element={<VehicleDetails onOpenTestDrive={handleOpenTestDrive} />} />
            <Route path="/compare" element={<CompareCars onOpenTestDrive={handleOpenTestDrive} />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/insurance" element={<InsurancePage />} />
            <Route path="/emi-calculator" element={<EmiCalculatorPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/book-service" element={<BookServicePage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:blogId" element={<SingleBlog />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book-test-drive" element={<BookTestDrivePage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Sticky Mobile Test Drive & WhatsApp Bar */}
        <StickyBottomBar onOpenTestDrive={handleOpenTestDrive} />

        {/* Global Test Drive Modal */}
        <TestDriveModal 
          isOpen={testDriveModalOpen} 
          onClose={() => setTestDriveModalOpen(false)} 
          preselectedCar={selectedCarForDrive} 
        />

      </div>
    </Router>
  );
}
