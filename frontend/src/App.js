import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import '@/App.css';

// Public pages
import Home from './pages/Home';
import Adopt from './pages/Adopt';
import AnimalDetail from './pages/AnimalDetail';
import HowItWorks from './pages/HowItWorks';
import Raffles from './pages/Raffles';
import Events from './pages/Events';
import HowToHelp from './pages/HowToHelp';
import Stories from './pages/Stories';
import FAQ from './pages/FAQ';
import Login from './pages/Login';

// Admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAnimals from './pages/admin/AdminAnimals';
import AdminVaccines from './pages/admin/AdminVaccines';
import AdminRaffles from './pages/admin/AdminRaffles';
import AdminEvents from './pages/admin/AdminEvents';
import AdminStories from './pages/admin/AdminStories';
import AdminDonations from './pages/admin/AdminDonations';
import AdminUsers from './pages/admin/AdminUsers';
import AdminReports from './pages/admin/AdminReports';

// Context
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/adotar" element={<Adopt />} />
            <Route path="/animal/:id" element={<AnimalDetail />} />
            <Route path="/como-funciona" element={<HowItWorks />} />
            <Route path="/rifas" element={<Raffles />} />
            <Route path="/eventos" element={<Events />} />
            <Route path="/como-ajudar" element={<HowToHelp />} />
            <Route path="/historias" element={<Stories />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/login" element={<Login />} />
            
            {/* Admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/animais"
              element={
                <ProtectedRoute adminOnly>
                  <AdminAnimals />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/vacinas"
              element={
                <ProtectedRoute adminOnly>
                  <AdminVaccines />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/rifas"
              element={
                <ProtectedRoute adminOnly>
                  <AdminRaffles />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/eventos"
              element={
                <ProtectedRoute adminOnly>
                  <AdminEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/historias"
              element={
                <ProtectedRoute adminOnly>
                  <AdminStories />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/doacoes"
              element={
                <ProtectedRoute adminOnly>
                  <AdminDonations />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/usuarios"
              element={
                <ProtectedRoute adminOnly>
                  <AdminUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/relatorios"
              element={
                <ProtectedRoute adminOnly>
                  <AdminReports />
                </ProtectedRoute>
              }
            />
          </Routes>
          <Toaster position="top-right" richColors />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
