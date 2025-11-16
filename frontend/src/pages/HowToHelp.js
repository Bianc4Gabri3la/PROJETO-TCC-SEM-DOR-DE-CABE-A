import React from 'react';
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
            Existem várias formas de apoiar a SAAU e fazer a diferença na vida dos animais resgatados!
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
                Nossa Vakinha é a principal fonte de recursos para manter os resgates, alimentação e cuidados veterinários. Com apenas R$ 10/mês, você ajuda a salvar vidas!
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
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">Doação via PIX</h2>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Prefere fazer uma doação única? Aceitamos doações via PIX. Qualquer valor ajuda!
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
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">Doação de Itens</h2>
              <p className="text-base text-gray-700 mb-4 leading-relaxed">
                Sempre precisamos de:
              </p>
              <ul className="text-base text-gray-700 space-y-2 mb-6">
                <li>• Ração para cães e gatos</li>
                <li>• Medicamentos veterinários</li>
                <li>• Cobertores e mantas</li>
                <li>• Brinquedos</li>
                <li>• Casinhas e caminhas</li>
                <li>• Material de limpeza</li>
              </ul>
              <p className="text-sm text-gray-600">
                Entre em contato para agendar a entrega: contato@saau.org.br
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <Home className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-4">Lar Temporário</h2>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Seja um lar temporário! Abrigue um animal por um período até ele encontrar uma família definitiva. Fornecemos todo apoio necessário.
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
                  <p className="text-sm text-gray-700">Ajude na alimentação, limpeza e socialização dos animais.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2D2D2D] mb-2">Eventos</h3>
                  <p className="text-sm text-gray-700">Participe da organização das feiras de adoção.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2D2D2D] mb-2">Divulgação</h3>
                  <p className="text-sm text-gray-700">Ajude nas redes sociais e comunicação.</p>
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
