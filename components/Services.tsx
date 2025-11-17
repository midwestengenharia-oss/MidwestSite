import React from 'react';
import { SunIcon, ToolsIcon, DocumentCheckIcon, BatteryIcon } from './icons/Icons';

const services = [
  {
    icon: <SunIcon className="w-12 h-12 text-secondary mb-4" />,
    title: 'Projetos Fotovoltaicos',
    description: 'Desenvolvemos projetos personalizados para maximizar a geração de energia e o retorno sobre seu investimento.',
  },
  {
    icon: <ToolsIcon className="w-12 h-12 text-secondary mb-4" />,
    title: 'Instalação e Manutenção',
    description: 'Equipe qualificada para instalação de painéis solares e manutenção preventiva, garantindo a eficiência do sistema.',
  },
  {
    icon: <DocumentCheckIcon className="w-12 h-12 text-secondary mb-4" />,
    title: 'Homologação de Projetos',
    description: 'Cuidamos de toda a burocracia e documentação para homologar seu projeto junto à concessionária de energia.',
  },
  {
    icon: <BatteryIcon className="w-12 h-12 text-secondary mb-4" />,
    title: 'Consultoria Energética',
    description: 'Analisamos seu consumo e propomos as melhores soluções em eficiência energética e sustentabilidade.',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sora font-bold text-primary">Nossas Soluções</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Oferecemos uma gama completa de serviços para transformar luz solar em economia.</p>
          <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-background p-8 rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
              {service.icon}
              <h3 className="text-xl font-sora font-bold text-primary mb-3">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;