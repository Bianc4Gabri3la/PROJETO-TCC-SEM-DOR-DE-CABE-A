import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';

const AnimalCard = ({ animal }) => {
  const getAgeLabel = (age) => {
    const labels = {
      filhote: 'Filhote',
      adulto: 'Adulto',
      idoso: 'Idoso'
    };
    return labels[age] || age;
  };

  const getSizeLabel = (size) => {
    const labels = {
      pequeno: 'Pequeno',
      medio: 'Médio',
      grande: 'Grande'
    };
    return labels[size] || size;
  };

  const getSpeciesLabel = (species) => {
    return species === 'cao' ? 'Cão' : 'Gato';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover" data-testid={`animal-card-${animal.id}`}>
      {/* Image */}
      <div className="relative h-64 bg-gray-200 overflow-hidden">
        {animal.photos && animal.photos.length > 0 ? (
          <img
            src={`${process.env.REACT_APP_BACKEND_URL}${animal.photos[0]}`}
            alt={animal.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
            <Heart size={48} className="text-gray-400" />
          </div>
        )}
        
        {/* Tags */}
        <div className="absolute top-3 right-3 space-y-2">
          {animal.special_needs && (
            <span className="block px-3 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">
              Especial
            </span>
          )}
          {animal.castrated && (
            <span className="block px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full">
              Castrado
            </span>
          )}
          {animal.vaccinated && (
            <span className="block px-3 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
              Vacinado
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-[#2D2D2D] mb-1">{animal.name}</h3>
            <p className="text-sm text-gray-600">{getSpeciesLabel(animal.species)} • {animal.sex === 'macho' ? 'Macho' : 'Fêmea'}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
          <span>{getAgeLabel(animal.age)}</span>
          <span>•</span>
          <span>Porte {getSizeLabel(animal.size)}</span>
        </div>

        <p className="text-sm text-gray-700 line-clamp-2 mb-4">
          {animal.description}
        </p>

        <Link
          to={`/animal/${animal.id}`}
          className="block w-full text-center btn-primary text-sm"
          data-testid={`view-details-btn-${animal.id}`}
        >
          Ver detalhes
        </Link>
      </div>
    </div>
  );
};

export default AnimalCard;
