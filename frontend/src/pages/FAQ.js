import React, { useState } from 'react';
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
