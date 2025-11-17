import React from 'react';
import { BadgeCheckIcon, LightBulbIcon, ScaleIcon, UsersIcon } from './icons/Icons';

const features = [
  {
    icon: <BadgeCheckIcon className="w-10 h-10 text-primary" />,
    title: 'Experiência Comprovada',
    description: 'Anos de atuação no mercado com um portfólio de projetos solares bem-sucedidos.',
  },
  {
    icon: <ScaleIcon className="w-10 h-10 text-primary" />,
    title: 'Qualidade Superior',
    description: 'Compromisso com os melhores equipamentos do mercado e os mais altos padrões de instalação.',
  },
  {
    icon: <LightBulbIcon className="w-10 h-10 text-primary" />,
    title: 'Inovação Tecnológica',
    description: 'Uso de tecnologias de ponta para otimizar a eficiência e o monitoramento do seu sistema.',
  },
  {
    icon: <UsersIcon className="w-10 h-10 text-primary" />,
    title: 'Foco no Cliente',
    description: 'Atendimento personalizado e transparente, focado em suas necessidades e no seu potencial de economia.',
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-primary text-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sora font-bold">Nossos Diferenciais</h2>
          <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">Por que a Midwest é a escolha certa para seu projeto de energia solar.</p>
           <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="bg-secondary p-4 rounded-full flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-sora font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;