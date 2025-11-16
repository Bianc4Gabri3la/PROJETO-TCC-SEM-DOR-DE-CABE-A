import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calendar, DollarSign, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = \`\${BACKEND_URL}/api\`;

const Raffles = () => {
  const [raffles, setRaffles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRaffles();
  }, []);

  const fetchRaffles = async () => {
    try {
      const response = await axios.get(\`\${API}/raffles\`);
      setRaffles(response.data);
    } catch (error) {
      console.error('Erro ao carregar rifas:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="bg-gradient-to-br from-amber-50 to-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4">Rifas Solidárias</h1>
          <p className="text-base text-gray-700 max-w-2xl">
            Participe das nossas rifas e ajude a manter os resgates da SAAU!
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando rifas...</p>
            </div>
          ) : raffles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {raffles.map((raffle) => (
                <div key={raffle.id} className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
                  {raffle.prize_image && (
                    <div className="h-48 bg-gray-200">
                      <img
                        src={\`\${BACKEND_URL}\${raffle.prize_image}\`}
                        alt={raffle.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={\`px-3 py-1 text-xs font-semibold rounded-full \${
                        raffle.status === 'ativa' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }\`}>
                        {raffle.status === 'ativa' ? 'Ativa' : 'Encerrada'}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#2D2D2D] mb-2">{raffle.title}</h3>
                    <p className="text-sm text-gray-700 mb-4 line-clamp-3">{raffle.description}</p>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign size={16} className="mr-2" />
                        <span>R$ {raffle.ticket_price.toFixed(2)} por número</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar size={16} className="mr-2" />
                        <span>Sorteio: {format(new Date(raffle.draw_date), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</span>
                      </div>
                    </div>
                    {raffle.external_link && raffle.status === 'ativa' && (
                      <a
                        href={raffle.external_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 btn-primary text-sm w-full justify-center"
                      >
                        <span>Participar</span>
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Nenhuma rifa disponível no momento.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Raffles;
