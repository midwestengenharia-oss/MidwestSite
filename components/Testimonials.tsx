import React from 'react';
import { QuoteIcon } from './icons/Icons';

const testimonials = [
  {
    quote: 'A Midwest superou nossas expectativas. Nossa conta de luz reduziu drasticamente e o atendimento foi impecável do início ao fim.',
    name: 'João & Maria Silva',
    title: 'Clientes Residenciais',
  },
  {
    quote: 'Comprometimento com prazos e um padrão de qualidade impecável. Um investimento com retorno garantido.',
    name: 'Carlos Andrade',
    title: 'Diretor, Empresa XYZ',
  },
  {
    quote: 'Encontramos na Midwest a solução técnica que precisávamos para nosso projeto industrial. A equipe é altamente qualificada e proativa.',
    name: 'Ana Pereira',
    title: 'Gerente Industrial',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sora font-bold text-primary">O Que Nossos Clientes Dizem</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">A satisfação de quem confia em nosso trabalho é nossa maior recompensa.</p>
          <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-background p-8 rounded-lg shadow-sm flex flex-col">
              <QuoteIcon className="w-10 h-10 text-secondary mb-4" />
              <p className="text-gray-700 italic flex-grow">"{testimonial.quote}"</p>
              <div className="mt-6 border-t border-gray-300 pt-4">
                <p className="font-bold text-primary">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;