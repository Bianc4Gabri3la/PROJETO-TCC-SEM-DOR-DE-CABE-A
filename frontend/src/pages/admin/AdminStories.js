import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { CheckCircle, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminStories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API}/admin/stories`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStories(response.data);
    } catch (error) {
      toast.error('Erro ao carregar histórias');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`${API}/admin/stories/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('História aprovada!');
      fetchStories();
    } catch (error) {
      toast.error('Erro ao aprovar');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Excluir esta história?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API}/admin/stories/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('História excluída!');
      fetchStories();
    } catch (error) {
      toast.error('Erro ao excluir');
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Gestão de Histórias de Adoção</h1>

        {loading ? (
          <div className="text-center py-12">Carregando...</div>
        ) : (
          <div className="grid gap-6">
            {stories.map((story) => (
              <div key={story.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{story.pet_name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        story.approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {story.approved ? 'Aprovada' : 'Pendente'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">Por: {story.adopter_name}</p>
                    <p className="text-gray-700">{story.story}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    {!story.approved && (
                      <Button size="sm" onClick={() => handleApprove(story.id)} className="bg-green-600 hover:bg-green-700">
                        <CheckCircle size={16} className="mr-1" />
                        Aprovar
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => handleDelete(story.id)} className="text-red-600">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {stories.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500">Nenhuma história enviada</p>
              </div>
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminStories;
