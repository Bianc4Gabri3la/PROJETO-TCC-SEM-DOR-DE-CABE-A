import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Heart, Calendar, Check, X as XIcon, ArrowLeft } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AnimalDetail = () => {
  const { id } = useParams();
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAdoptForm, setShowAdoptForm] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    city_state: '',
    housing_type: '',
    had_pets: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAnimal();
  }, [id]);

  const fetchAnimal = async () => {
    try {
      const response = await axios.get(`${API}/animals/${id}`);
      setAnimal(response.data);
    } catch (error) {
      console.error('Erro ao carregar animal:', error);
      toast.error('Erro ao carregar informações do animal');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/adoption-requests`, {
        ...formData,
        animal_id: id
      });
      toast.success('Pedido enviado com sucesso! Entraremos em contato em breve.');
      setShowAdoptForm(false);
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        city_state: '',
        housing_type: '',
        had_pets: '',
        message: ''
      });
    } catch (error) {
      console.error('Erro ao enviar pedido:', error);
      toast.error('Erro ao enviar pedido. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Carregando...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!animal) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-gray-600 mb-4">Animal não encontrado.</p>
          <Link to="/adotar" className="btn-primary">
            Ver outros animais
          </Link>
        </div>
      </div>
    );
  }

  const getLabel = (type, value) => {
    const labels = {
      age: { filhote: 'Filhote', adulto: 'Adulto', idoso: 'Idoso' },
      size: { pequeno: 'Pequeno', medio: 'Médio', grande: 'Grande' },
      species: { cao: 'Cão', gato: 'Gato' }
    };
    return labels[type]?.[value] || value;
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <Link to="/adotar" className="inline-flex items-center space-x-2 text-[#F5B800] hover:text-[#d9a300] mb-6" data-testid="back-to-adopt-link">
          <ArrowLeft size={20} />
          <span>Voltar para adoções</span>
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div>
            <div className="relative h-96 lg:h-full min-h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-xl">
              {animal.photos && animal.photos.length > 0 ? (
                <img
                  src={`${BACKEND_URL}${animal.photos[0]}`}
                  alt={animal.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Heart size={64} className="text-gray-400" />
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4" data-testid="animal-name">{animal.name}</h1>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {animal.castrated && (
                <span className="px-4 py-2 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                  Castrado
                </span>
              )}
              {animal.vaccinated && (
                <span className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">
                  Vacinado
                </span>
              )}
              {animal.dewormed && (
                <span className="px-4 py-2 bg-purple-100 text-purple-700 text-sm font-semibold rounded-full">
                  Vermifugado
                </span>
              )}
              {animal.special_needs && (
                <span className="px-4 py-2 bg-orange-100 text-orange-700 text-sm font-semibold rounded-full">
                  Necessidades Especiais
                </span>
              )}
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Espécie</p>
                  <p className="font-semibold text-[#2D2D2D]">{getLabel('species', animal.species)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Sexo</p>
                  <p className="font-semibold text-[#2D2D2D]">{animal.sex === 'macho' ? 'Macho' : 'Fêmea'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Idade</p>
                  <p className="font-semibold text-[#2D2D2D]">{getLabel('age', animal.age)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Porte</p>
                  <p className="font-semibold text-[#2D2D2D]">{getLabel('size', animal.size)}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#2D2D2D] mb-3">Sobre {animal.name}</h2>
              <p className="text-base text-gray-700 leading-relaxed">{animal.description}</p>
            </div>

            {animal.health_notes && (
              <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                <h3 className="text-lg font-bold text-[#2D2D2D] mb-2">Observações de saúde</h3>
                <p className="text-sm text-gray-700">{animal.health_notes}</p>
              </div>
            )}

            <button
              onClick={() => setShowAdoptForm(true)}
              className="w-full btn-primary text-lg"
              data-testid="quero-adotar-btn"
            >
              Quero adotar {animal.name}
            </button>
          </div>
        </div>
      </div>

      {/* Adoption Form Dialog */}
      <Dialog open={showAdoptForm} onOpenChange={setShowAdoptForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="adoption-form-dialog">
          <DialogHeader>
            <DialogTitle>Formulário de Interesse em Adoção</DialogTitle>
            <DialogDescription>
              Preencha os dados abaixo para manifestar seu interesse em adotar {animal.name}.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="full_name">Nome completo *</Label>
              <Input
                id="full_name"
                data-testid="form-full-name"
                required
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="email">E-mail *</Label>
              <Input
                id="email"
                type="email"
                data-testid="form-email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="phone">Telefone/WhatsApp *</Label>
              <Input
                id="phone"
                data-testid="form-phone"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="city_state">Cidade/Estado *</Label>
              <Input
                id="city_state"
                data-testid="form-city"
                required
                placeholder="Ex: Umuarama/PR"
                value={formData.city_state}
                onChange={(e) => setFormData({ ...formData, city_state: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="housing_type">Tipo de moradia *</Label>
              <Input
                id="housing_type"
                data-testid="form-housing"
                required
                placeholder="Ex: Casa com quintal, apartamento, etc."
                value={formData.housing_type}
                onChange={(e) => setFormData({ ...formData, housing_type: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="had_pets">Já teve animais de estimação antes? *</Label>
              <Textarea
                id="had_pets"
                data-testid="form-had-pets"
                required
                placeholder="Conte um pouco sobre sua experiência..."
                value={formData.had_pets}
                onChange={(e) => setFormData({ ...formData, had_pets: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="message">Mensagem adicional (opcional)</Label>
              <Textarea
                id="message"
                data-testid="form-message"
                placeholder="Alguma informação que gostaria de compartilhar..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <div className="flex space-x-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAdoptForm(false)}
                className="flex-1"
                data-testid="form-cancel-btn"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-[#F5B800] hover:bg-[#d9a300]"
                data-testid="form-submit-btn"
              >
                {submitting ? 'Enviando...' : 'Enviar pedido'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default AnimalDetail;
