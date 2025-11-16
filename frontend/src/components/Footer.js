import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#2D2D2D] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo e Sobre */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_254a83a8-be5e-4149-b986-3bf541781ec0/artifacts/xkgl6agl_imagem_2025-11-16_141833061-removebg-preview.png" 
                alt="SAAU Logo" 
                className="h-12 w-auto"
              />
              <div>
                <h3 className="text-lg font-bold">SAAU</h3>
                <p className="text-xs text-gray-400">Umuarama/PR</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              A SAAU - Sociedade de Amparo aos Animais de Umuarama atua no resgate e encaminhamento de cães e gatos para adoção responsável, promovendo o bem-estar animal em nossa região.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-gray-300 hover:text-[#F5B800] transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/adotar" className="text-sm text-gray-300 hover:text-[#F5B800] transition-colors">
                  Quero adotar
                </Link>
              </li>
              <li>
                <Link to="/rifas" className="text-sm text-gray-300 hover:text-[#F5B800] transition-colors">
                  Rifas solidárias
                </Link>
              </li>
              <li>
                <Link to="/eventos" className="text-sm text-gray-300 hover:text-[#F5B800] transition-colors">
                  Eventos
                </Link>
              </li>
              <li>
                <Link to="/como-ajudar" className="text-sm text-gray-300 hover:text-[#F5B800] transition-colors">
                  Como ajudar
                </Link>
              </li>
              <li>
                <Link to="/historias" className="text-sm text-gray-300 hover:text-[#F5B800] transition-colors">
                  Histórias de adoção
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm text-gray-300 hover:text-[#F5B800] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-[#F5B800] mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-300">
                  Rua Exemplo, 123<br />
                  Umuarama - PR, 87500-000
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-[#F5B800]" />
                <a href="mailto:contato@saau.org.br" className="text-sm text-gray-300 hover:text-[#F5B800] transition-colors">
                  contato@saau.org.br
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/saau"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#F5B800] flex items-center justify-center hover:bg-[#FF8C42] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/saau"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#F5B800] flex items-center justify-center hover:bg-[#FF8C42] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} SAAU - Sociedade de Amparo aos Animais de Umuarama. Todos os direitos reservados.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-sm text-gray-400 hover:text-[#F5B800] transition-colors">
                Termos de Uso
              </a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-sm text-gray-400 hover:text-[#F5B800] transition-colors">
                Política de Privacidade
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
