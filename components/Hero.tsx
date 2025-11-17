import React from 'react';
import { ArrowRightIcon } from './icons/Icons';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-background h-[90vh] min-h-[600px] flex items-center">
        <div className="absolute top-0 right-0 h-full w-1/2 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1508515053969-7b94596338d8?q=80&w=2072&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background to-transparent"></div>
        
      <div className="container mx-auto px-6 text-left relative z-10">
        <h1 className="text-4xl md:text-6xl font-sora font-extrabold text-primary mb-4 leading-tight max-w-2xl">
          Soluções em Energia Solar que <span className="text-secondary">Impulsionam o Futuro</span>.
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto md:mx-0 mb-8">
          Projetamos e implementamos sistemas fotovoltaicos de alta performance para residências, comércios e indústrias.
        </p>
        <a href="#contact" className="inline-flex items-center gap-3 bg-secondary text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-accent transition-all transform hover:scale-105 shadow-lg">
          Simule sua Economia <ArrowRightIcon className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
};

export default Hero;