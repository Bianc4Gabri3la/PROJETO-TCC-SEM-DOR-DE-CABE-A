import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    location: '',
    external_link: ''
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API}/admin/events`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEvents(response.data);
    } catch (error) {
      toast.error('Erro ao carregar eventos');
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
        event_date: new Date(formData.event_date).toISOString()
      };

      if (editingEvent) {
        await axios.put(`${API}/admin/events/${editingEvent.id}`, data, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Evento atualizado!');
      } else {
        await axios.post(`${API}/admin/events`, data, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Evento criado!');
      }
      
      setShowForm(false);
      resetForm();
      fetchEvents();
    } catch (error) {
      toast.error('Erro ao salvar evento');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Excluir este evento?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API}/admin/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Evento excluído!');
      fetchEvents();
    } catch (error) {
      toast.error('Erro ao excluir');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      event_date: '',
      location: '',
      external_link: ''
    });
    setEditingEvent(null);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      event_date: event.event_date.split('T')[0],
      location: event.location,
      external_link: event.external_link || ''
    });
    setShowForm(true);
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Eventos</h1>
          <Button onClick={() => { resetForm(); setShowForm(true); }} className="bg-[#F5B800] hover:bg-[#d9a300]">
            <Plus size={20} className="mr-2" />
            Novo Evento
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">Carregando...</div>
        ) : (
          <div className="grid gap-6">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    <div className="flex gap-6 text-sm">
                      <div>
                        <span className="text-gray-500">Data:</span>
                        <span className="ml-2 font-semibold">{new Date(event.event_date).toLocaleString('pt-BR')}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Local:</span>
                        <span className="ml-2 font-semibold">{event.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(event)}>
                      <Edit size={16} />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDelete(event.id)} className="text-red-600">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {events.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500">Nenhum evento cadastrado</p>
              </div>
            )}
          </div>
        )}

        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingEvent ? 'Editar Evento' : 'Novo Evento'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Título *</Label>
                <Input required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div>
                <Label>Descrição *</Label>
                <Textarea required rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Data e Hora *</Label>
                  <Input type="datetime-local" required value={formData.event_date} onChange={(e) => setFormData({ ...formData, event_date: e.target.value })} />
                </div>
                <div>
                  <Label>Local *</Label>
                  <Input required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                </div>
              </div>
              <div>
                <Label>Link Externo</Label>
                <Input placeholder="https://..." value={formData.external_link} onChange={(e) => setFormData({ ...formData, external_link: e.target.value })} />
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1">
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1 bg-[#F5B800] hover:bg-[#d9a300]">
                  {editingEvent ? 'Atualizar' : 'Criar'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminEvents;
