import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle, FileText, UserCheck, Home } from 'lucide-react';

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="bg-gradient-to-br from-amber-50 to-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4">Como funciona</h1>
          <p className="text-base text-gray-700 max-w-2xl">
            Entenda o processo de adoção da SAAU e prepare-se para dar um lar amoroso a um animal.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-12">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-16 h-16 bg-[#F5B800] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                1
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#2D2D2D] mb-3">Escolha um animal</h2>
                <p className="text-base text-gray-700 leading-relaxed">
                  Navegue pelo nosso catálogo de animais disponíveis para adoção. Cada perfil contém informações sobre personalidade, saúde e necessidades do animal. Escolha aquele que mais combina com seu estilo de vida.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-16 h-16 bg-[#F5B800] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                2
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#2D2D2D] mb-3">Preencha o formulário</h2>
                <p className="text-base text-gray-700 leading-relaxed">
                  Manifeste seu interesse preenchendo nosso formulário online. Precisaremos saber sobre sua moradia, experiência com animais e motivação para adotar. Seja sincero - queremos garantir o melhor match!
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-16 h-16 bg-[#F5B800] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                3
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#2D2D2D] mb-3">Entrevista e visita</h2>
                <p className="text-base text-gray-700 leading-relaxed">
                  Nossa equipe entrará em contato para uma entrevista. Faremos uma visita ao local onde o animal viverá para garantir que está adequado. Também agendaremos um encontro entre você e o animal escolhido.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-16 h-16 bg-[#F5B800] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                4
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#2D2D2D] mb-3">Termo de adoção</h2>
                <p className="text-base text-gray-700 leading-relaxed">
                  Após aprovação, você assinará um termo de adoção responsável, comprometendo-se com os cuidados do animal. O animal será entregue vacinado, vermifugado e, quando possível, castrado.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-16 h-16 bg-[#F5B800] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                5
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#2D2D2D] mb-3">Acompanhamento pós-adoção</h2>
                <p className="text-base text-gray-700 leading-relaxed">
                  Não abandonamos você após a adoção! Faremos acompanhamentos periódicos para garantir que está tudo bem. Estamos sempre disponíveis para tirar dúvidas e orientar sobre cuidados.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-8 bg-gradient-to-br from-amber-50 to-white rounded-2xl">
            <h3 className="text-2xl font-bold text-[#2D2D2D] mb-4">Requisitos para adoção</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="text-[#F5B800] flex-shrink-0 mt-1" size={20} />
                <span className="text-base text-gray-700">Ser maior de 18 anos</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-[#F5B800] flex-shrink-0 mt-1" size={20} />
                <span className="text-base text-gray-700">Ter moradia adequada (casa ou apartamento permitido para pets)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-[#F5B800] flex-shrink-0 mt-1" size={20} />
                <span className="text-base text-gray-700">Ter condições financeiras para manter o animal</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-[#F5B800] flex-shrink-0 mt-1" size={20} />
                <span className="text-base text-gray-700">Comprometer-se com os cuidados veterinários necessários</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-[#F5B800] flex-shrink-0 mt-1" size={20} />
                <span className="text-base text-gray-700">Aceitar visitas de acompanhamento pós-adoção</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorks;
