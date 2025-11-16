import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AnimalCard from '../components/AnimalCard';
import { Heart, Users, Calendar, DollarSign, CheckCircle, ArrowRight } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [animals, setAnimals] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [animalsRes, storiesRes] = await Promise.all([
        axios.get(`${API}/animals?limit=6`),
        axios.get(`${API}/stories`)
      ]);
      setAnimals(animalsRes.data);
      setStories(storiesRes.data.slice(0, 3));
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-white py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2D2D2D] mb-6 leading-tight">
                Adote um amigo,<br />
                <span className="text-[#F5B800]">mude duas vidas</span>
              </h1>
              <p className="text-base text-gray-700 mb-8 leading-relaxed">
                A SAAU resgata e encaminha cães e gatos para adoção responsável em Umuarama e região. Juntos, podemos fazer a diferença na vida desses animais que precisam de um lar amoroso.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/adotar" className="btn-primary" data-testid="hero-adotar-btn">
                  Quero adotar
                </Link>
                <Link to="/como-ajudar" className="btn-outline" data-testid="hero-ajudar-btn">
                  Como ajudar
                </Link>
              </div>
            </div>
            <div className="hidden md:block animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&h=600&fit=crop"
                alt="Cão e gato"
                className="rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Destaques de Doações */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#2D2D2D] mb-12">
            Faça a diferença
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-2xl shadow-lg card-hover text-center" data-testid="vakinha-card">
              <div className="w-16 h-16 bg-[#F5B800] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#2D2D2D] mb-3">Vakinha Oficial</h3>
              <p className="text-sm text-gray-700 mb-6">
                Apoie a SAAU com uma doação recorrente e ajude a manter nossos resgates.
              </p>
              <a
                href="https://vakinha.com.br/saau"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
                data-testid="vakinha-btn"
              >
                Doar pela Vakinha
              </a>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl shadow-lg card-hover text-center" data-testid="rifas-card">
              <div className="w-16 h-16 bg-[#FF8C42] rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#2D2D2D] mb-3">Rifas Solidárias</h3>
              <p className="text-sm text-gray-700 mb-6">
                Participe das nossas rifas e concorra a prêmios incríveis ajudando os animais.
              </p>
              <Link to="/rifas" className="btn-secondary text-sm" data-testid="rifas-btn">
                Ver rifas
              </Link>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-2xl shadow-lg card-hover text-center" data-testid="eventos-card">
              <div className="w-16 h-16 bg-[#8B4513] rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#2D2D2D] mb-3">Próximos Eventos</h3>
              <p className="text-sm text-gray-700 mb-6">
                Participe dos nossos eventos e conheça os animais disponíveis para adoção.
              </p>
              <Link to="/eventos" className="btn-primary text-sm" data-testid="eventos-btn">
                Ver eventos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre a SAAU */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2D2D] mb-6">
              Sobre a SAAU
            </h2>
            <p className="text-base text-gray-700 mb-6 leading-relaxed">
              A SAAU - Sociedade de Amparo aos Animais de Umuarama é uma organização sem fins lucrativos dedicada ao resgate, reabilitação e encaminhamento de cães e gatos abandonados para adoção responsável.
            </p>
            <p className="text-base text-gray-700 mb-12 leading-relaxed">
              Atuamos em Umuarama/PR desde 2010, promovendo o bem-estar animal através de campanhas de conscientização, eventos de adoção e parcerias com veterinários locais. Nosso objetivo é garantir que cada animal resgatado encontre um lar cheio de amor e cuidado.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#F5B800] mb-2">500+</div>
                <div className="text-sm text-gray-600">Animais resgatados</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#F5B800] mb-2">300+</div>
                <div className="text-sm text-gray-600">Adoções realizadas</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#F5B800] mb-2">15</div>
                <div className="text-sm text-gray-600">Anos de atuação</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#F5B800] mb-2">100+</div>
                <div className="text-sm text-gray-600">Voluntários</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#2D2D2D] mb-12">
            Como funciona a adoção
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F5B800] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-[#2D2D2D] mb-2">Encontre um animal</h3>
              <p className="text-sm text-gray-600">
                Navegue pelo nosso catálogo e conheça os animais disponíveis para adoção.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F5B800] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-[#2D2D2D] mb-2">Envie seu interesse</h3>
              <p className="text-sm text-gray-600">
                Preencha o formulário com suas informações e conte um pouco sobre você.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F5B800] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-[#2D2D2D] mb-2">Avaliação e entrevista</h3>
              <p className="text-sm text-gray-600">
                Nossa equipe entrará em contato para uma entrevista e visita.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F5B800] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-[#2D2D2D] mb-2">Finalização</h3>
              <p className="text-sm text-gray-600">
                Assine o termo de responsabilidade e leve seu novo amigo para casa!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Como Ajudar */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#2D2D2D] mb-12">
            Como você pode ajudar
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center card-hover">
              <DollarSign className="text-[#F5B800] mx-auto mb-4" size={40} />
              <h3 className="text-base font-bold text-[#2D2D2D] mb-2">Doar pela Vakinha</h3>
              <p className="text-sm text-gray-600 mb-4">
                Contribua mensalmente para custear alimentação e cuidados veterinários.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center card-hover">
              <Heart className="text-[#FF8C42] mx-auto mb-4" size={40} />
              <h3 className="text-base font-bold text-[#2D2D2D] mb-2">Doação de itens</h3>
              <p className="text-sm text-gray-600 mb-4">
                Ração, medicamentos, cobertores e brinquedos são sempre bem-vindos.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center card-hover">
              <Users className="text-[#8B4513] mx-auto mb-4" size={40} />
              <h3 className="text-base font-bold text-[#2D2D2D] mb-2">Lar temporário</h3>
              <p className="text-sm text-gray-600 mb-4">
                Abrigue um animal temporariamente até encontrar uma família definitiva.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center card-hover">
              <CheckCircle className="text-[#F5B800] mx-auto mb-4" size={40} />
              <h3 className="text-base font-bold text-[#2D2D2D] mb-2">Voluntariado</h3>
              <p className="text-sm text-gray-600 mb-4">
                Ajude nos eventos, divulgação e cuidado direto com os animais.
              </p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/como-ajudar" className="btn-primary" data-testid="saiba-mais-ajudar-btn">
              Saiba mais
            </Link>
          </div>
        </div>
      </section>

      {/* Animais Disponíveis */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2D2D]">
              Animais disponíveis para adoção
            </h2>
            <Link to="/adotar" className="hidden sm:flex items-center space-x-2 text-[#F5B800] font-semibold hover:text-[#d9a300] transition-colors" data-testid="ver-todos-animais-link">
              <span>Ver todos</span>
              <ArrowRight size={20} />
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando animais...</p>
            </div>
          ) : animals.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="animals-grid">
              {animals.map((animal) => (
                <AnimalCard key={animal.id} animal={animal} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Nenhum animal disponível no momento.</p>
            </div>
          )}

          <div className="text-center mt-8 sm:hidden">
            <Link to="/adotar" className="btn-primary">
              Ver todos os animais
            </Link>
          </div>
        </div>
      </section>

      {/* Histórias de Adoção */}
      {stories.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-orange-50 to-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#2D2D2D] mb-12">
              Histórias de adoção
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {stories.map((story) => (
                <div key={story.id} className="bg-white p-6 rounded-2xl shadow-lg card-hover">
                  <div className="mb-4">
                    <Heart className="text-[#F5B800] mb-2" size={32} />
                    <h3 className="text-lg font-bold text-[#2D2D2D]">{story.pet_name}</h3>
                    <p className="text-sm text-gray-600">Adotado por {story.adopter_name}</p>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-4">{story.story}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/historias" className="btn-primary" data-testid="ver-historias-btn">
                Ver mais histórias
              </Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Home;
