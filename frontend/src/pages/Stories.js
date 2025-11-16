import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Heart } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = \`\${BACKEND_URL}/api`;

const API = `${BACKEND_URL}/api`;
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const response = await axios.get(\`\${API}/stories\`);
      setStories(response.data);
    } catch (error) {
      console.error('Erro ao carregar histórias:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="bg-gradient-to-br from-amber-50 to-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4">Histórias de adoção</h1>
          <p className="text-base text-gray-700 max-w-2xl">
            Conheça as histórias emocionantes de quem adotou através da SAAU!
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-[#F5B800] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando histórias...</p>
            </div>
          ) : stories.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {stories.map((story) => (
                <div key={story.id} className="bg-white rounded-2xl shadow-lg p-6 card-hover">
                  <Heart className="text-[#F5B800] mb-4" size={32} />
                  <h3 className="text-xl font-bold text-[#2D2D2D] mb-2">{story.pet_name}</h3>
                  <p className="text-sm text-gray-600 mb-4">Adotado por {story.adopter_name}</p>
                  <p className="text-base text-gray-700 leading-relaxed">{story.story}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Nenhuma história disponível no momento.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Stories;
