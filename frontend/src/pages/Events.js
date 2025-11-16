import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = \`\${BACKEND_URL}/api\`;

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get(\`\${API}/events\`);
      setEvents(response.data);
    } catch (error) {
      console.error('Erro ao carregar eventos:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="bg-gradient-to-br from-amber-50 to-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4">Eventos</h1>
          <p className="text-base text-gray-700 max-w-2xl">
            Participe dos nossos eventos e conheça os animais disponíveis para adoção!
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando eventos...</p>
            </div>
          ) : events.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {events.map((event) => (
                <div key={event.id} className="bg-white rounded-2xl shadow-lg p-6 card-hover">
                  <h3 className="text-2xl font-bold text-[#2D2D2D] mb-4">{event.title}</h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start text-gray-700">
                      <Calendar size={20} className="mr-3 text-[#F5B800] flex-shrink-0 mt-1" />
                      <span>{format(new Date(event.event_date), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}</span>
                    </div>
                    <div className="flex items-start text-gray-700">
                      <MapPin size={20} className="mr-3 text-[#F5B800] flex-shrink-0 mt-1" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="text-base text-gray-700 mb-6 leading-relaxed">{event.description}</p>
                  {event.external_link && (
                    <a
                      href={event.external_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-[#F5B800] hover:text-[#d9a300] font-semibold"
                    >
                      <span>Mais informações</span>
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Nenhum evento agendado no momento.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Events;
