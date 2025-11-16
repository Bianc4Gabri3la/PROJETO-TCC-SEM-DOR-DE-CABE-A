# Criar todas as páginas admin completas

pages = {
    'AdminRaffles': '''import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminRaffles = () => {
  const [raffles, setRaffles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingRaffle, setEditingRaffle] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ticket_price: '',
    total_tickets: '',
    draw_date: '',
    external_link: '',
    status: 'ativa'
  });

  useEffect(() => {
    fetchRaffles();
  }, []);

  const fetchRaffles = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API}/admin/raffles`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRaffles(response.data);
    } catch (error) {
      toast.error('Erro ao carregar rifas');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const data = {
        ...formData,
        ticket_price: parseFloat(formData.ticket_price),
        total_tickets: formData.total_tickets ? parseInt(formData.total_tickets) : null,
        draw_date: new Date(formData.draw_date).toISOString()
      };

      if (editingRaffle) {
        await axios.put(`${API}/admin/raffles/${editingRaffle.id}`, data, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Rifa atualizada!');
      } else {
        await axios.post(`${API}/admin/raffles`, data, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Rifa criada!');
      }
      
      setShowForm(false);
      resetForm();
      fetchRaffles();
    } catch (error) {
      toast.error('Erro ao salvar rifa');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Excluir esta rifa?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API}/admin/raffles/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Rifa excluída!');
      fetchRaffles();
    } catch (error) {
      toast.error('Erro ao excluir');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      ticket_price: '',
      total_tickets: '',
      draw_date: '',
      external_link: '',
      status: 'ativa'
    });
    setEditingRaffle(null);
  };

  const handleEdit = (raffle) => {
    setEditingRaffle(raffle);
    setFormData({
      title: raffle.title,
      description: raffle.description,
      ticket_price: raffle.ticket_price.toString(),
      total_tickets: raffle.total_tickets?.toString() || '',
      draw_date: raffle.draw_date.split('T')[0],
      external_link: raffle.external_link || '',
      status: raffle.status
    });
    setShowForm(true);
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Rifas</h1>
          <Button onClick={() => { resetForm(); setShowForm(true); }} className="bg-[#F5B800] hover:bg-[#d9a300]">
            <Plus size={20} className="mr-2" />
            Nova Rifa
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">Carregando...</div>
        ) : (
          <div className="grid gap-6">
            {raffles.map((raffle) => (
              <div key={raffle.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{raffle.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        raffle.status === 'ativa' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {raffle.status === 'ativa' ? 'Ativa' : raffle.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{raffle.description}</p>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Valor:</span>
                        <span className="ml-2 font-semibold">R$ {raffle.ticket_price.toFixed(2)}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Sorteio:</span>
                        <span className="ml-2 font-semibold">{new Date(raffle.draw_date).toLocaleDateString('pt-BR')}</span>
                      </div>
                      {raffle.total_tickets && (
                        <div>
                          <span className="text-gray-500">Números:</span>
                          <span className="ml-2 font-semibold">{raffle.total_tickets}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(raffle)}>
                      <Edit size={16} />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDelete(raffle.id)} className="text-red-600">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {raffles.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500">Nenhuma rifa cadastrada</p>
              </div>
            )}
          </div>
        )}

        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingRaffle ? 'Editar Rifa' : 'Nova Rifa'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Título *</Label>
                <Input required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div>
                <Label>Descrição *</Label>
                <Textarea required rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Valor do Número *</Label>
                  <Input type="number" step="0.01" required value={formData.ticket_price} onChange={(e) => setFormData({ ...formData, ticket_price: e.target.value })} />
                </div>
                <div>
                  <Label>Total de Números</Label>
                  <Input type="number" value={formData.total_tickets} onChange={(e) => setFormData({ ...formData, total_tickets: e.target.value })} />
                </div>
                <div>
                  <Label>Data do Sorteio *</Label>
                  <Input type="date" required value={formData.draw_date} onChange={(e) => setFormData({ ...formData, draw_date: e.target.value })} />
                </div>
              </div>
              <div>
                <Label>Link Externo</Label>
                <Input placeholder="https://..." value={formData.external_link} onChange={(e) => setFormData({ ...formData, external_link: e.target.value })} />
              </div>
              <div>
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ativa">Ativa</SelectItem>
                    <SelectItem value="pausada">Pausada</SelectItem>
                    <SelectItem value="encerrada">Encerrada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1">
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1 bg-[#F5B800] hover:bg-[#d9a300]">
                  {editingRaffle ? 'Atualizar' : 'Criar'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminRaffles;
'''
}

for name, content in pages.items():
    with open(f'/app/frontend/src/pages/admin/{name}.js', 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"{name} criado!")

