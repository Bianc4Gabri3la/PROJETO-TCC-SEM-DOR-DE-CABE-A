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
import { format } from 'date-fns';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminVaccines = () => {
  const [vaccines, setVaccines] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    animal_id: '',
    vaccine_type: '',
    application_date: '',
    next_dose_date: '',
    notes: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const [vaccinesRes, animalsRes] = await Promise.all([
        axios.get(`${API}/admin/vaccines`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${API}/admin/animals`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);
      setVaccines(vaccinesRes.data);
      setAnimals(animalsRes.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      toast.error('Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API}/admin/vaccines`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Vacina registrada com sucesso!');
      setShowForm(false);
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Erro ao salvar vacina:', error);
      toast.error('Erro ao salvar vacina');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este registro?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API}/admin/vaccines/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Registro excluído com sucesso!');
      fetchData();
    } catch (error) {
      console.error('Erro ao excluir:', error);
      toast.error('Erro ao excluir registro');
    }
  };

  const resetForm = () => {
    setFormData({
      animal_id: '',
      vaccine_type: '',
      application_date: '',
      next_dose_date: '',
      notes: ''
    });
  };

  const getAnimalName = (animalId) => {
    const animal = animals.find(a => a.id === animalId);
    return animal ? animal.name : 'Desconhecido';
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Vacinas</h1>
          <Button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="bg-[#F5B800] hover:bg-[#d9a300]"
          >
            <Plus size={20} className="mr-2" />
            Registrar Vacina
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Carregando...</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Animal</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo de Vacina</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data Aplicação</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Próxima Dose</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {vaccines.length > 0 ? (
                    vaccines.map((vaccine) => (
                      <tr key={vaccine.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{getAnimalName(vaccine.animal_id)}</td>
                        <td className="px-6 py-4 text-gray-600">{vaccine.vaccine_type}</td>
                        <td className="px-6 py-4 text-gray-600">
                          {vaccine.application_date ? format(new Date(vaccine.application_date), 'dd/MM/yyyy') : '-'}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {vaccine.next_dose_date ? format(new Date(vaccine.next_dose_date), 'dd/MM/yyyy') : '-'}
                        </td>
                        <td className="px-6 py-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(vaccine.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                        Nenhum registro de vacina encontrado
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Form Dialog */}
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Registrar Vacina</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="animal_id">Animal *</Label>
                <Select 
                  value={formData.animal_id} 
                  onValueChange={(value) => setFormData({ ...formData, animal_id: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um animal" />
                  </SelectTrigger>
                  <SelectContent>
                    {animals.map((animal) => (
                      <SelectItem key={animal.id} value={animal.id}>
                        {animal.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="vaccine_type">Tipo de Vacina *</Label>
                <Input
                  id="vaccine_type"
                  required
                  placeholder="Ex: V10, Antirrábica, etc."
                  value={formData.vaccine_type}
                  onChange={(e) => setFormData({ ...formData, vaccine_type: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="application_date">Data de Aplicação *</Label>
                  <Input
                    id="application_date"
                    type="date"
                    required
                    value={formData.application_date}
                    onChange={(e) => setFormData({ ...formData, application_date: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="next_dose_date">Próxima Dose</Label>
                  <Input
                    id="next_dose_date"
                    type="date"
                    value={formData.next_dose_date}
                    onChange={(e) => setFormData({ ...formData, next_dose_date: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Observações</Label>
                <Textarea
                  id="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <div className="flex space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-[#F5B800] hover:bg-[#d9a300]"
                >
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

export default AdminVaccines;
