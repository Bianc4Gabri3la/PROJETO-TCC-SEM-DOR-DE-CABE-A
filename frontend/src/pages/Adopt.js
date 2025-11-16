import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AnimalCard from '../components/AnimalCard';
import { Search, Filter, X } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Adopt = () => {
  const [animals, setAnimals] = useState([]);
  const [filteredAnimals, setFilteredAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState({
    species: '',
    age: '',
    size: '',
    sex: '',
    special_needs: ''
  });

  useEffect(() => {
    fetchAnimals();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [animals, filters]);

  const fetchAnimals = async () => {
    try {
      const response = await axios.get(`${API}/animals?limit=100`);
      setAnimals(response.data);
    } catch (error) {
      console.error('Erro ao carregar animais:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...animals];

    if (filters.species) {
      filtered = filtered.filter(a => a.species === filters.species);
    }
    if (filters.age) {
      filtered = filtered.filter(a => a.age === filters.age);
    }
    if (filters.size) {
      filtered = filtered.filter(a => a.size === filters.size);
    }
    if (filters.sex) {
      filtered = filtered.filter(a => a.sex === filters.sex);
    }
    if (filters.special_needs === 'true') {
      filtered = filtered.filter(a => a.special_needs === true);
    }

    setFilteredAnimals(filtered);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      species: '',
      age: '',
      size: '',
      sex: '',
      special_needs: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-50 to-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4">Quero adotar</h1>
          <p className="text-base text-gray-700 max-w-2xl">
            Conheça os animais disponíveis para adoção e encontre seu novo melhor amigo!
          </p>
        </div>
      </section>

      {/* Filters and Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Filter Toggle Button (Mobile) */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden mb-4 flex items-center space-x-2 btn-primary text-sm"
            data-testid="filter-toggle-btn"
          >
            <Filter size={18} />
            <span>Filtros</span>
          </button>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-[#2D2D2D]">Filtros</h3>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[#F5B800] hover:text-[#d9a300] font-semibold"
                    data-testid="clear-filters-btn"
                  >
                    Limpar
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Species */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Espécie
                    </label>
                    <select
                      value={filters.species}
                      onChange={(e) => handleFilterChange('species', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent"
                      data-testid="filter-species"
                    >
                      <option value="">Todos</option>
                      <option value="cao">Cão</option>
                      <option value="gato">Gato</option>
                    </select>
                  </div>

                  {/* Age */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Idade
                    </label>
                    <select
                      value={filters.age}
                      onChange={(e) => handleFilterChange('age', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent"
                      data-testid="filter-age"
                    >
                      <option value="">Todos</option>
                      <option value="filhote">Filhote</option>
                      <option value="adulto">Adulto</option>
                      <option value="idoso">Idoso</option>
                    </select>
                  </div>

                  {/* Size */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Porte
                    </label>
                    <select
                      value={filters.size}
                      onChange={(e) => handleFilterChange('size', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent"
                      data-testid="filter-size"
                    >
                      <option value="">Todos</option>
                      <option value="pequeno">Pequeno</option>
                      <option value="medio">Médio</option>
                      <option value="grande">Grande</option>
                    </select>
                  </div>

                  {/* Sex */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Sexo
                    </label>
                    <select
                      value={filters.sex}
                      onChange={(e) => handleFilterChange('sex', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent"
                      data-testid="filter-sex"
                    >
                      <option value="">Todos</option>
                      <option value="macho">Macho</option>
                      <option value="femea">Fêmea</option>
                    </select>
                  </div>

                  {/* Special Needs */}
                  <div>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.special_needs === 'true'}
                        onChange={(e) => handleFilterChange('special_needs', e.target.checked ? 'true' : '')}
                        className="w-4 h-4 text-[#F5B800] border-gray-300 rounded focus:ring-[#F5B800]"
                        data-testid="filter-special-needs"
                      />
                      <span className="text-sm font-semibold text-gray-700">
                        Necessidades especiais
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Animals Grid */}
            <div className="flex-1">
              <div className="mb-6">
                <p className="text-gray-600">
                  <span className="font-semibold text-[#2D2D2D]">{filteredAnimals.length}</span> {filteredAnimals.length === 1 ? 'animal encontrado' : 'animais encontrados'}
                </p>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-600">Carregando animais...</p>
                </div>
              ) : filteredAnimals.length > 0 ? (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8" data-testid="filtered-animals-grid">
                  {filteredAnimals.map((animal) => (
                    <AnimalCard key={animal.id} animal={animal} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-2xl shadow">
                  <p className="text-gray-600">Nenhum animal encontrado com os filtros selecionados.</p>
                  <button
                    onClick={clearFilters}
                    className="mt-4 text-[#F5B800] font-semibold hover:text-[#d9a300]"
                  >
                    Limpar filtros
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Adopt;
