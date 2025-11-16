import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, PawPrint, Syringe, Ticket, Calendar, Heart, DollarSign, Users, FileText, LogOut } from 'lucide-react';

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: Home },
    { path: '/admin/animais', label: 'Animais', icon: PawPrint },
    { path: '/admin/vacinas', label: 'Vacinas', icon: Syringe },
    { path: '/admin/rifas', label: 'Rifas', icon: Ticket },
    { path: '/admin/eventos', label: 'Eventos', icon: Calendar },
    { path: '/admin/historias', label: 'Histórias', icon: Heart },
    { path: '/admin/doacoes', label: 'Doações', icon: DollarSign },
    { path: '/admin/usuarios', label: 'Usuários', icon: Users, adminOnly: true },
    { path: '/admin/relatorios', label: 'Relatórios', icon: FileText, adminOnly: true },
  ];

  const filteredMenuItems = menuItems.filter(item => 
    !item.adminOnly || user?.role === 'admin'
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="p-6">
          <Link to="/admin/dashboard" className="flex items-center space-x-3 mb-8">
            <img 
              src="https://customer-assets.emergentagent.com/job_254a83a8-be5e-4149-b986-3bf541781ec0/artifacts/xkgl6agl_imagem_2025-11-16_141833061-removebg-preview.png" 
              alt="SAAU" 
              className="h-10 w-auto"
            />
            <div>
              <h1 className="text-lg font-bold">SAAU Admin</h1>
              <p className="text-xs text-gray-400">{user?.name}</p>
            </div>
          </Link>

          <nav className="space-y-2">
            {filteredMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={\`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors \${
                    isActive
                      ? 'bg-[#F5B800] text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }\`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors w-full mt-8"
          >
            <LogOut size={20} />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-content p-8">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
