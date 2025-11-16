import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Início' },
    { path: '/adotar', label: 'Quero adotar' },
    { path: '/como-funciona', label: 'Como funciona' },
    { path: '/rifas', label: 'Rifas solidárias' },
    { path: '/eventos', label: 'Eventos' },
    { path: '/como-ajudar', label: 'Como ajudar' },
    { path: '/historias', label: 'Histórias de adoção' },
    { path: '/faq', label: 'FAQ' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_254a83a8-be5e-4149-b986-3bf541781ec0/artifacts/xkgl6agl_imagem_2025-11-16_141833061-removebg-preview.png" 
              alt="SAAU Logo" 
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-xl font-bold text-[#2D2D2D]">SAAU</h1>
              <p className="text-xs text-gray-600">Umuarama/PR</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-[#F5B800] text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                data-testid={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/login"
              className="ml-4 btn-primary text-sm"
              data-testid="nav-entrar-btn"
            >
              Entrar
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2" data-testid="mobile-menu">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-[#F5B800] text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/login"
              className="block w-full text-center btn-primary text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              Entrar
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
