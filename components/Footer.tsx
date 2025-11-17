import React from 'react';
import { MidwestIcon } from './icons/Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-background">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
             <a href="#" className="flex items-center gap-3 text-white mb-4">
                <MidwestIcon className="w-10 h-10" color="#FDF1EF" />
                <span className="text-2xl font-sora font-bold tracking-tighter">Midwest</span>
            </a>
            <p className="text-gray-400 max-w-md">Soluções em energia solar que impulsionam o futuro.</p>
          </div>
          <div>
            <h4 className="font-sora font-bold text-lg mb-4">Navegação</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#why-us" className="text-gray-400 hover:text-white transition-colors">Diferenciais</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-white transition-colors">Projetos</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-sora font-bold text-lg mb-4">Contato</h4>
            <ul className="space-y-2 text-gray-400">
                <li>Rua Fictícia, 123</li>
                <li>Cidade, Estado</li>
                <li>(11) 98765-4321</li>
                <li>contato@midwest.com.br</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Midwest Engenharia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;