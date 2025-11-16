import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import axios from 'axios';
import { Plus, Edit, Trash2, Eye, Upload, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const AdminAnimals = () => {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    species: 'cao',
    age: 'adulto',
    size: 'medio',
    sex: 'macho',
    castrated: false,
    vaccinated: false,
    dewormed: false,
    special_needs: false,
    description: '',
    health_notes: ''
  });

  useEffect(() => {
    fetchAnimals();
  }, []);

  const fetchAnimals = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API}/admin/animals`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAnimals(response.data);
    } catch (error) {
      console.error('Erro ao carregar animais:', error);
      toast.error('Erro ao carregar animais');
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = async (animalId, file) => {
    if (!file) return;
    
    // Validar tamanho
    if (file.size > MAX_FILE_SIZE) {
      toast.error('Foto muito grande! Máximo 5MB');
      return;
    }
    
    // Validar tipo
    if (!file.type.startsWith('image/')) {
      toast.error('Apenas imagens são permitidas');
      return;
    }
    
    setUploadingPhoto(true);
    
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('file', file);
      
      await axios.post(`${API}/admin/animals/${animalId}/photos`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      
      toast.success('Foto adicionada com sucesso!');
      fetchAnimals();
    } catch (error) {
      console.error('Erro ao fazer upload:', error);
      toast.error('Erro ao adicionar foto');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleFileSelect = (e, animalId) => {
    const file = e.target.files[0];
    if (file) {
      // Criar preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      // Upload
      handlePhotoUpload(animalId, file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('token');
      
      if (editingAnimal) {
        await axios.put(`${API}/admin/animals/${editingAnimal.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Animal atualizado com sucesso!');
      } else {
        const response = await axios.post(`${API}/admin/animals`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Animal cadastrado com sucesso!');
        
        // Se tiver preview de foto, fazer upload
        if (photoPreview && response.data) {
          const fileInput = document.getElementById('photo-upload-new');
          if (fileInput && fileInput.files[0]) {
            await handlePhotoUpload(response.data.id, fileInput.files[0]);
          }
        }
      }
      
      setShowForm(false);
      setEditingAnimal(null);
      resetForm();
      fetchAnimals();
    } catch (error) {
      console.error('Erro ao salvar animal:', error);
      toast.error('Erro ao salvar animal');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este animal?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API}/admin/animals/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Animal excluído com sucesso!');
      fetchAnimals();
    } catch (error) {
      console.error('Erro ao excluir animal:', error);
      toast.error('Erro ao excluir animal');
    }
  };

  const handleEdit = (animal) => {
    setEditingAnimal(animal);
    setFormData({
      name: animal.name,
      species: animal.species,
      age: animal.age,
      size: animal.size,
      sex: animal.sex,
      castrated: animal.castrated,
      vaccinated: animal.vaccinated,
      dewormed: animal.dewormed,
      special_needs: animal.special_needs,
      description: animal.description,
      health_notes: animal.health_notes || ''
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      species: 'cao',
      age: 'adulto',
      size: 'medio',
      sex: 'macho',
      castrated: false,
      vaccinated: false,
      dewormed: false,
      special_needs: false,
      description: '',
      health_notes: ''
    });
    setPhotoPreview(null);
  };

  const getStatusBadge = (status) => {
    const badges = {
      disponivel: 'bg-green-100 text-green-700',
      em_processo: 'bg-yellow-100 text-yellow-700',
      adotado: 'bg-blue-100 text-blue-700'
    };
    const labels = {
      disponivel: 'Disponível',
      em_processo: 'Em Processo',
      adotado: 'Adotado'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${badges[status] || 'bg-gray-100 text-gray-700'}`}>
        {labels[status] || status}
      </span>
    );
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Animais</h1>
          <Button
            onClick={() => {
              setEditingAnimal(null);
              resetForm();
              setShowForm(true);
            }}
            className="bg-[#F5B800] hover:bg-[#d9a300]"
          >
            <Plus size={20} className="mr-2" />
            Novo Animal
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Espécie</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Idade</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Porte</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {animals.map((animal) => (
                    <tr key={animal.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{animal.name}</td>
                      <td className="px-6 py-4 text-gray-600">{animal.species === 'cao' ? 'Cão' : 'Gato'}</td>
                      <td className="px-6 py-4 text-gray-600">{animal.age}</td>
                      <td className="px-6 py-4 text-gray-600">{animal.size}</td>
                      <td className="px-6 py-4">{getStatusBadge(animal.status)}</td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(animal)}
                          >
                            <Edit size={16} />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(animal.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Form Dialog */}
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingAnimal ? 'Editar Animal' : 'Novo Animal'}</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="species">Espécie *</Label>
                  <Select value={formData.species} onValueChange={(value) => setFormData({ ...formData, species: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cao">Cão</SelectItem>
                      <SelectItem value="gato">Gato</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="age">Idade *</Label>
                  <Select value={formData.age} onValueChange={(value) => setFormData({ ...formData, age: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="filhote">Filhote</SelectItem>
                      <SelectItem value="adulto">Adulto</SelectItem>
                      <SelectItem value="idoso">Idoso</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="size">Porte *</Label>
                  <Select value={formData.size} onValueChange={(value) => setFormData({ ...formData, size: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pequeno">Pequeno</SelectItem>
                      <SelectItem value="medio">Médio</SelectItem>
                      <SelectItem value="grande">Grande</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="sex">Sexo *</Label>
                  <Select value={formData.sex} onValueChange={(value) => setFormData({ ...formData, sex: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="macho">Macho</SelectItem>
                      <SelectItem value="femea">Fêmea</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="castrated"
                    checked={formData.castrated}
                    onChange={(e) => setFormData({ ...formData, castrated: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="castrated" className="font-normal">Castrado</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="vaccinated"
                    checked={formData.vaccinated}
                    onChange={(e) => setFormData({ ...formData, vaccinated: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="vaccinated" className="font-normal">Vacinado</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="dewormed"
                    checked={formData.dewormed}
                    onChange={(e) => setFormData({ ...formData, dewormed: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="dewormed" className="font-normal">Vermifugado</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="special_needs"
                    checked={formData.special_needs}
                    onChange={(e) => setFormData({ ...formData, special_needs: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="special_needs" className="font-normal">Necessidades Especiais</Label>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Descrição *</Label>
                <Textarea
                  id="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="health_notes">Observações de Saúde</Label>
                <Textarea
                  id="health_notes"
                  rows={3}
                  value={formData.health_notes}
                  onChange={(e) => setFormData({ ...formData, health_notes: e.target.value })}
                />
              </div>

              {/* Upload de Fotos */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                <Label className="block mb-3">Fotos do Animal</Label>
                
                {editingAnimal && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-3">Fotos atuais:</p>
                    {editingAnimal.photos && editingAnimal.photos.length > 0 ? (
                      <div className="grid grid-cols-4 gap-2">
                        {editingAnimal.photos.map((photo, idx) => (
                          <div key={idx} className="relative">
                            <img
                              src={`${BACKEND_URL}${photo}`}
                              alt={`Foto ${idx + 1}`}
                              className="w-full h-24 object-cover rounded-lg"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">Nenhuma foto cadastrada</p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-center">
                  <label className="flex flex-col items-center px-4 py-3 bg-white text-[#F5B800] rounded-lg border-2 border-[#F5B800] cursor-pointer hover:bg-[#FFF9E6] transition-colors">
                    <Upload className="mb-2" size={24} />
                    <span className="text-sm font-semibold">
                      {editingAnimal ? 'Adicionar Nova Foto' : 'Selecionar Foto'}
                    </span>
                    <span className="text-xs text-gray-500 mt-1">Máximo 5MB</span>
                    <input
                      id={editingAnimal ? `photo-upload-${editingAnimal.id}` : 'photo-upload-new'}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        if (editingAnimal) {
                          handleFileSelect(e, editingAnimal.id);
                        } else {
                          const file = e.target.files[0];
                          if (file) {
                            if (file.size > MAX_FILE_SIZE) {
                              toast.error('Foto muito grande! Máximo 5MB');
                              return;
                            }
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setPhotoPreview(reader.result);
                            };
                            reader.readAsDataURL(file);
                          }
                        }
                      }}
                      disabled={uploadingPhoto}
                    />
                  </label>
                </div>

                {photoPreview && !editingAnimal && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 mb-2">Preview:</p>
                    <div className="relative inline-block">
                      <img
                        src={photoPreview}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoPreview(null);
                          const input = document.getElementById('photo-upload-new');
                          if (input) input.value = '';
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {uploadingPhoto && (
                  <div className="mt-3 text-center">
                    <div className="inline-block w-6 h-6 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm text-gray-600 mt-2">Enviando foto...</p>
                  </div>
                )}
              </div>

              <div className="flex space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditingAnimal(null);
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
                  {editingAnimal ? 'Atualizar' : 'Cadastrar'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminAnimals;
