import os

# Páginas simples que faltam
pages_content = {
    '/app/frontend/src/pages/Raffles.js': '''import React, { useEffect, useState } from 'react';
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
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4">Rifas Solid\u00e1rias</h1>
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
                        <span>R$ {raffle.ticket_price.toFixed(2)} por n\u00famero</span>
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
              <p className="text-gray-600">Nenhuma rifa dispon\u00edvel no momento.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Raffles;
''',

    '/app/frontend/src/pages/Events.js': '''import React, { useEffect, useState } from 'react';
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
            Participe dos nossos eventos e conhe\u00e7a os animais dispon\u00edveis para ado\u00e7\u00e3o!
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
                      <span>{format(new Date(event.event_date), "dd 'de' MMMM 'de' yyyy '\u00e0s' HH:mm", { locale: ptBR })}</span>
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
                      <span>Mais informa\u00e7\u00f5es</span>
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
''',

    '/app/frontend/src/pages/HowToHelp.js': '''import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Heart, DollarSign, Home, Users, Package } from 'lucide-react';

const HowToHelp = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="bg-gradient-to-br from-amber-50 to-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4">Como ajudar</h1>
          <p className="text-base text-gray-700 max-w-2xl">
            Existem v\u00e1rias formas de apoiar a SAAU e fazer a diferen\u00e7a na vida dos animais resgatados!
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-[#F5B800] rounded-full flex items-center justify-center mb-6">
                <Heart className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">Vakinha Oficial</h2>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Nossa Vakinha \u00e9 a principal fonte de recursos para manter os resgates, alimenta\u00e7\u00e3o e cuidados veterin\u00e1rios. Com apenas R$ 10/m\u00eas, voc\u00ea ajuda a salvar vidas!
              </p>
              <a
                href="https://vakinha.com.br/saau"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-block"
              >
                Acessar Vakinha
              </a>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-[#FF8C42] rounded-full flex items-center justify-center mb-6">
                <DollarSign className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">Doa\u00e7\u00e3o via PIX</h2>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Prefere fazer uma doa\u00e7\u00e3o \u00fanica? Aceitamos doa\u00e7\u00f5es via PIX. Qualquer valor ajuda!
              </p>
              <div className="bg-white p-4 rounded-lg mb-6">
                <p className="text-sm text-gray-600 mb-2">Chave PIX:</p>
                <p className="font-mono font-semibold text-[#2D2D2D]">contato@saau.org.br</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6">
                <Package className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">Doa\u00e7\u00e3o de Itens</h2>
              <p className="text-base text-gray-700 mb-4 leading-relaxed">
                Sempre precisamos de:
              </p>
              <ul className="text-base text-gray-700 space-y-2 mb-6">
                <li>\u2022 Ra\u00e7\u00e3o para c\u00e3es e gatos</li>
                <li>\u2022 Medicamentos veterin\u00e1rios</li>
                <li>\u2022 Cobertores e mantas</li>
                <li>\u2022 Brinquedos</li>
                <li>\u2022 Casinhas e caminhas</li>
                <li>\u2022 Material de limpeza</li>
              </ul>
              <p className="text-sm text-gray-600">
                Entre em contato para agendar a entrega: contato@saau.org.br
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <Home className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">Lar Tempor\u00e1rio</h2>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Seja um lar tempor\u00e1rio! Abrigue um animal por um per\u00edodo at\u00e9 ele encontrar uma fam\u00edlia definitiva. Fornecemos todo apoio necess\u00e1rio.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg md:col-span-2">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <Users className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">Voluntariado</h2>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Temos diversas oportunidades de voluntariado:
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-[#2D2D2D] mb-2">Cuidados diretos</h3>
                  <p className="text-sm text-gray-700">Ajude na alimenta\u00e7\u00e3o, limpeza e socializa\u00e7\u00e3o dos animais.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2D2D2D] mb-2">Eventos</h3>
                  <p className="text-sm text-gray-700">Participe da organiza\u00e7\u00e3o das feiras de ado\u00e7\u00e3o.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2D2D2D] mb-2">Divulga\u00e7\u00e3o</h3>
                  <p className="text-sm text-gray-700">Ajude nas redes sociais e comunica\u00e7\u00e3o.</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-6">
                Interessado? Entre em contato: contato@saau.org.br
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowToHelp;
'''
}

# Escrever todos os arquivos
for path, content in pages_content.items():
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Criado: {path}")

print("\\nTodas as páginas criadas com sucesso!")
