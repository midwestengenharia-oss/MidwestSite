import React, { useState } from 'react';
import { MenuIcon, XIcon, MidwestIcon } from './icons/Icons';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: 'Serviços' },
    { href: '#why-us', label: 'Diferenciais' },
    { href: '#projects', label: 'Projetos' },
    { href: '#contact', label: 'Contato' },
  ];

  return (
    <header className="bg-background/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <a href="#" className="flex items-center gap-3 text-primary hover:opacity-80 transition-opacity">
            <MidwestIcon className="w-10 h-10" />
            <span className="text-2xl font-sora font-bold tracking-tighter">Midwest</span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-gray-700 hover:text-secondary font-medium transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="hidden md:inline-block bg-secondary text-white font-bold py-2 px-6 rounded-full hover:bg-accent transition-all transform hover:scale-105">
            Solicitar Orçamento
          </a>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary focus:outline-none">
              {isOpen ? <XIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden mt-4 ${isOpen ? 'block' : 'hidden'}`}>
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-gray-700 hover:text-secondary font-medium transition-colors py-2" onClick={() => setIsOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#contact" className="w-full text-center bg-secondary text-white font-bold py-3 px-6 rounded-full hover:bg-accent transition-colors" onClick={() => setIsOpen(false)}>
              Solicitar Orçamento
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;