import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import InfoSection from './components/InfoSection';
import ServicesSection from './components/ServicesSection';
import CatalogSection from './components/CatalogSection';
import CatalogDetail from './components/CatalogDetail';
import OrderForm from './components/OrderForm';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

function MainLayout() {
  const location = useLocation();
  const hideNavbar =
    location.pathname.match(/^\/catalog\/[^/]+\/order$/) ||
    location.pathname.startsWith('/admin');

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <InfoSection />
              <ServicesSection />
            </>
          }
        />
        <Route path="/catalog" element={<CatalogSection />} />
        <Route path="/catalog/:id" element={<CatalogDetail />} />
        <Route path="/catalog/:id/order" element={<OrderForm />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/catalog" element={<AdminDashboard />} />
        <Route path="/admin/order" element={<AdminDashboard />} />
        <Route path="/admin/website" element={<AdminDashboard />} />
        <Route path="/admin/report" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}