import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PublicLayout from '../components/layout/PublicLayout';
import AdminLayout from '../components/layout/AdminLayout';

// Public Pages
import HomePage from '../pages/Home/HomePage';
import AboutPage from '../pages/About/AboutPage';
import ProductsPage from '../pages/Products/ProductsPage';
import ServicesPage from '../pages/Services/ServicesPage';
import CustomersPublicPage from '../pages/Customers/CustomersPublicPage';
import ContactPage from '../pages/Contact/ContactPage';
import LoginPage from '../pages/Login/LoginPage';

// Admin / Quotation Pages
import AdminDashboard from '../pages/Dashboard/AdminDashboard';
import ProductManagement from '../pages/Products/ProductManagement';
import CustomerManagement from '../pages/Customers/CustomerManagement';
import CreateQuotation from '../pages/Quotations/CreateQuotation';
import QuotationHistory from '../pages/Quotations/QuotationHistory';
import QuotationDetails from '../pages/Quotations/QuotationDetails';
import ReportsPage from '../pages/Dashboard/ReportsPage';
import SettingsPage from '../pages/Dashboard/SettingsPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Corporate Website Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/customers" element={<CustomersPublicPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* Standalone Authentication Route */}
      <Route path="/login" element={<LoginPage />} />

      {/* Admin Panel & Quotation System Routes */}
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<ProductManagement />} />
        <Route path="/admin/customers" element={<CustomerManagement />} />
        <Route path="/admin/reports" element={<ReportsPage />} />
        <Route path="/admin/settings" element={<SettingsPage />} />
        
        {/* Quotation Management Module */}
        <Route path="/quotations" element={<QuotationHistory />} />
        <Route path="/quotations/create" element={<CreateQuotation />} />
        <Route path="/quotations/:id" element={<QuotationDetails />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
