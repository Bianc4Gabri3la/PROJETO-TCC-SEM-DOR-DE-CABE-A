pages = {
    '/app/frontend/src/pages/Stories.js': '''import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Heart } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = \`\${BACKEND_URL}/api\`;

const Stories = () => {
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
''',

    '/app/frontend/src/pages/FAQ.js': '''import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      category: 'Adoção',
      questions: [
        {
          q: 'Quanto custa para adotar?',
          a: 'A adoção pela SAAU é gratuita! Não cobramos taxa. Apenas solicitamos que o adotante se comprometa com os cuidados do animal.'
        },
        {
          q: 'Posso adotar morando em apartamento?',
          a: 'Sim! O importante é que o ambiente seja adequado e que você tenha autorização do condomínio para ter animais de estimação.'
        },
        {
          q: 'Quanto tempo demora o processo de adoção?',
          a: 'O processo pode levar de 1 a 2 semanas, dependendo da disponibilidade para visitas e entrevistas.'
        },
        {
          q: 'Posso escolher a raça do animal?',
          a: 'Trabalhamos principalmente com animais sem raça definida (SRD). Ocasionalmente temos animais de raça, mas o foco é o perfil comportamental e não a raça.'
        }
      ]
    },
    {
      category: 'Cuidados',
      questions: [
        {
          q: 'Os animais vêm vacinados?',
          a: 'Sim! Todos os animais são entregues vacinados conforme o protocolo adequado para a idade.'
        },
        {
          q: 'O animal já vem castrado?',
          a: 'Quando possível, sim. Animais adultos geralmente já vêm castrados. Para filhotes, orientamos sobre o momento ideal da castração.'
        },
        {
          q: 'Preciso levar ao veterinário logo após adotar?',
          a: 'Recomendamos uma consulta de check-up nos primeiros dias, mas não é obrigatório se o animal estiver saudável.'
        }
      ]
    },
    {
      category: 'Doações',
      questions: [
        {
          q: 'Como faço para doar?',
          a: 'Você pode doar pela nossa Vakinha oficial, via PIX ou com itens como ração e medicamentos. Veja mais na página "Como ajudar".'
        },
        {
          q: 'As doações têm recibo para dedução do IR?',
          a: 'Infelizmente ainda não emitimos recibos para dedução de imposto de renda, mas trabalhamos para isso!'
        },
        {
          q: 'Posso doar ração aberta?',
          a: 'Preferimos ração lacrada ou em embalagens bem fechadas, por questões de higiene e segurança alimentar.'
        }
      ]
    },
    {
      category: 'Rifas e Eventos',
      questions: [
        {
          q: 'Como participo das rifas?',
          a: 'Acesse a página de Rifas, escolha a rifa que deseja e clique no link para participar. Geralmente usamos plataformas externas para gerenciar as rifas.'
        },
        {
          q: 'Quando são os eventos de adoção?',
          a: 'Realizamos eventos mensalmente, geralmente aos finais de semana. Acompanhe nossa página de Eventos e redes sociais!'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="bg-gradient-to-br from-amber-50 to-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2D2D2D] mb-4">Perguntas Frequentes</h1>
          <p className="text-base text-gray-700 max-w-2xl">
            Tire suas dúvidas sobre adoção, cuidados e como ajudar a SAAU.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {faqs.map((category, idx) => (
            <div key={idx} className="mb-12">
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">{category.category}</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((item, qIdx) => (
                  <AccordionItem key={qIdx} value={\`item-\${idx}-\${qIdx}\`} className="bg-white border border-gray-200 rounded-xl px-6">
                    <AccordionTrigger className="text-left font-semibold text-[#2D2D2D] hover:text-[#F5B800]">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-gray-700 leading-relaxed pt-2 pb-4">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQ;
''',

    '/app/frontend/src/pages/Login.js': '''import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password, false);
        toast.success('Login realizado com sucesso!');
        navigate('/');
      } else {
        await register(name, email, password);
        toast.success('Cadastro realizado com sucesso!');
        navigate('/');
      }
    } catch (error) {
      console.error('Erro:', error);
      toast.error(error.response?.data?.detail || 'Erro ao processar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{isLogin ? 'Entrar' : 'Criar conta'}</CardTitle>
              <CardDescription>
                {isLogin ? 'Acesse sua conta de adotante' : 'Crie uma conta para acompanhar suas adoções'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <Label htmlFor="name">Nome completo</Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                )}
                
                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#F5B800] hover:bg-[#d9a300]"
                  disabled={loading}
                >
                  {loading ? 'Processando...' : (isLogin ? 'Entrar' : 'Criar conta')}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-[#F5B800] hover:text-[#d9a300] font-semibold"
                >
                  {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça login'}
                </button>
              </div>

              <div className="mt-4 text-center">
                <Link to="/admin/login" className="text-sm text-gray-600 hover:text-gray-800">
                  Acesso administrativo →
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
'''
}

for path, content in pages.items():
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Criado: {path}")

print("\\nPáginas públicas finalizadas!")
