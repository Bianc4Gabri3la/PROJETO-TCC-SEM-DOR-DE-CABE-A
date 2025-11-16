import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { PawPrint, Heart, DollarSign, Clock } from 'lucide-react';
const API = `${BACKEND_URL}/api`;
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = \`\${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(\`\${API}/admin/stats\`, {
        headers: { Authorization: \`Bearer \${token}\` }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <div className="w-16 h-16 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </AdminLayout>
    );
  }

  const statCards = [
    {
      label: 'Total de Animais',
      value: stats?.total_animals || 0,
      icon: PawPrint,
      color: 'bg-blue-500'
    },
    {
      label: 'Animais Disponíveis',
      value: stats?.available_animals || 0,
      icon: Heart,
      color: 'bg-green-500'
    },
    {
      label: 'Adoções Realizadas',
      value: stats?.adopted_animals || 0,
      icon: Heart,
      color: 'bg-purple-500'
    },
    {
      label: 'Pedidos Pendentes',
      value: stats?.pending_requests || 0,
      icon: Clock,
      color: 'bg-orange-500'
    },
    {
      label: 'Total Doado',
      value: \`R$ \${(stats?.total_donated || 0).toFixed(2)}\`,
      icon: DollarSign,
      color: 'bg-green-600'
    }
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={\`\${stat.color} p-3 rounded-lg\`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
