import os

os.makedirs('/app/frontend/src/components', exist_ok=True)

# AdminLayout component
admin_layout = '''import React from 'react';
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
'''

with open('/app/frontend/src/components/AdminLayout.js', 'w', encoding='utf-8') as f:
    f.write(admin_layout)

print("AdminLayout criado!")

# Now create admin pages
admin_pages = {
    '/app/frontend/src/pages/admin/AdminLogin.js': '''import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { toast } from 'sonner';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password, true);
      toast.success('Login realizado com sucesso!');
      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Erro:', error);
      toast.error(error.response?.data?.detail || 'Erro ao fazer login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <img 
            src="https://customer-assets.emergentagent.com/job_254a83a8-be5e-4149-b986-3bf541781ec0/artifacts/xkgl6agl_imagem_2025-11-16_141833061-removebg-preview.png" 
            alt="SAAU" 
            className="h-20 w-auto mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-white">Painel Administrativo</h1>
          <p className="text-gray-400 mt-2">SAAU - Umuarama/PR</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Acesso restrito</CardTitle>
            <CardDescription>
              Entre com suas credenciais de administrador
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@saau.com"
                />
              </div>

              <div>
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#F5B800] hover:bg-[#d9a300]"
                disabled={loading}
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>

            <div className="mt-4 text-center text-sm text-gray-600">
              <p>Credenciais padrão:</p>
              <p className="font-mono mt-1">admin@saau.com / admin123</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminLogin;
'''
}

for path, content in admin_pages.items():
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Criado: {path}")

print("\\nArquivos admin base criados!")
