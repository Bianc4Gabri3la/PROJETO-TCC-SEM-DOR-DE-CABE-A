import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { Plus, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDonations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    donation_type: 'vakinha',
    donor_name: '',
    notes: ''
  });

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API}/admin/donations`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDonations(response.data);
    } catch (error) {
      toast.error('Erro ao carregar doações');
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
        date: new Date(formData.date).toISOString(),
        amount: parseFloat(formData.amount)
      };

      await axios.post(`${API}/admin/donations`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Doação registrada!');
      setShowForm(false);
      resetForm();
      fetchDonations();
    } catch (error) {
      toast.error('Erro ao registrar doação');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Excluir este registro?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API}/admin/donations/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Doação excluída!');
      fetchDonations();
    } catch (error) {
      toast.error('Erro ao excluir');
    }
  };

  const resetForm = () => {
    setFormData({
      date: '',
      amount: '',
      donation_type: 'vakinha',
      donor_name: '',
      notes: ''
    });
  };

  const totalDonated = donations.reduce((sum, d) => sum + d.amount, 0);

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Doações</h1>
          <Button onClick={() => { resetForm(); setShowForm(true); }} className="bg-[#F5B800] hover:bg-[#d9a300]">
            <Plus size={20} className="mr-2" />
            Registrar Doação
          </Button>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Total Arrecadado</p>
            <p className="text-4xl font-bold text-green-600">R$ {totalDonated.toFixed(2)}</p>
            <p className="text-sm text-gray-500 mt-2">{donations.length} doações registradas</p>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">Carregando...</div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doador</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {donations.map((donation) => (
                  <tr key={donation.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{new Date(donation.date).toLocaleDateString('pt-BR')}</td>
                    <td className="px-6 py-4 font-semibold text-green-600">R$ {donation.amount.toFixed(2)}</td>
                    <td className="px-6 py-4">{donation.donation_type}</td>
                    <td className="px-6 py-4">{donation.donor_name || '-'}</td>
                    <td className="px-6 py-4">
                      <Button size="sm" variant="outline" onClick={() => handleDelete(donation.id)} className="text-red-600">
                        <Trash2 size={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
                {donations.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                      Nenhuma doação registrada
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Doação</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Data *</Label>
                  <Input type="date" required value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                </div>
                <div>
                  <Label>Valor *</Label>
                  <Input type="number" step="0.01" required placeholder="0.00" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />
                </div>
              </div>
              <div>
                <Label>Tipo de Doação *</Label>
                <Select value={formData.donation_type} onValueChange={(value) => setFormData({ ...formData, donation_type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vakinha">Vakinha</SelectItem>
                    <SelectItem value="pix">PIX</SelectItem>
                    <SelectItem value="evento">Evento</SelectItem>
                    <SelectItem value="rifa">Rifa</SelectItem>
                    <SelectItem value="doador_direto">Doador Direto</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Nome do Doador</Label>
                <Input value={formData.donor_name} onChange={(e) => setFormData({ ...formData, donor_name: e.target.value })} />
              </div>
              <div>
                <Label>Observações</Label>
                <Textarea rows={2} value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1">
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1 bg-[#F5B800] hover:bg-[#d9a300]">
                  Registrar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminDonations;
