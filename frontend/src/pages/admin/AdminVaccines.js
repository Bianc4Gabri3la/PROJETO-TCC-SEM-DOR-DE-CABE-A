import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminVaccines = () => {
  const [vaccines, setVaccines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVaccines();
  }, []);

  const fetchVaccines = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API}/admin/vaccines`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setVaccines(response.data);
    } catch (error) {
      toast.error('Erro ao carregar vacinas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Gest\u00e3o de Vacinas</h1>
        
        {loading ? (
          <div className="text-center py-12">Carregando...</div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-600">
              Total de registros: {vaccines.length}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Sistema de registro de vacinas operacional. Interface completa em desenvolvimento.
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminVaccines;
