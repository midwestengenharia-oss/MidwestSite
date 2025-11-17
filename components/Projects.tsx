import React from 'react';

const projects = [
  {
    image: 'https://images.unsplash.com/photo-1624397840029-211b2283a54b?q=80&w=1974&auto=format&fit=crop',
    category: 'Residencial',
    title: 'Sistema Residencial em Telhado',
    description: 'Instalação de sistema fotovoltaico em residência, gerando economia e sustentabilidade para a família.',
  },
  {
    image: 'https://images.unsplash.com/photo-1629253254397-26803b22413e?q=80&w=2070&auto=format&fit=crop',
    category: 'Agronegócio',
    title: 'Usina Solar para Agronegócio',
    description: 'Projeto de grande porte para fazenda, otimizando custos de produção com energia limpa.',
  },
  {
    image: 'https://images.unsplash.com/photo-1632486246920-5c68f7f52f37?q=80&w=2070&auto=format&fit=crop',
    category: 'Comercial',
    title: 'Estacionamento Solar (Carport)',
    description: 'Solução inovadora para empresa, cobrindo vagas de estacionamento com painéis solares.',
  },
  {
    image: 'https://images.unsplash.com/photo-1594229792484-2f47c352a138?q=80&w=1968&auto=format&fit=crop',
    category: 'Industrial',
    title: 'Planta Fotovoltaica Industrial',
    description: 'Implementação de sistema em telhado de galpão industrial para suprir a demanda energética da produção.',
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sora font-bold text-primary">Nossos Projetos</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Conheça alguns dos trabalhos que nos enchem de orgulho.</p>
          <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden group">
              <div className="overflow-hidden h-64">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <span className="text-sm font-semibold text-accent">{project.category}</span>
                <h3 className="text-xl font-sora font-bold text-primary mt-2 mb-3">{project.title}</h3>
                <p className="text-gray-700">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;