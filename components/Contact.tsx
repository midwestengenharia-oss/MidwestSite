import React from 'react';
import { MailIcon, PhoneIcon, LocationMarkerIcon } from './icons/Icons';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sora font-bold text-primary">Entre em Contato</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Vamos conversar sobre o seu projeto solar. Estamos prontos para ajudar.</p>
          <div className="mt-4 w-24 h-1 bg-secondary mx-auto rounded"></div>
        </div>
        <div className="flex flex-wrap -mx-4">
          <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
            <div className="bg-white p-8 rounded-lg shadow-md h-full">
              <h3 className="text-2xl font-sora font-bold text-primary mb-6">Envie uma Mensagem</h3>
              <form>
                <div className="mb-4">
                  <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nome</label>
                  <input type="text" id="name" name="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
                </div>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">E-mail</label>
                  <input type="email" id="email" name="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary" />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Mensagem</label>
                  <textarea id="message" name="message" rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"></textarea>
                </div>
                <button type="submit" className="w-full bg-secondary text-white font-bold py-3 px-6 rounded-full hover:bg-accent transition-colors">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-4">
             <div className="bg-primary text-white p-8 rounded-lg shadow-md h-full flex flex-col justify-center">
                <h3 className="text-2xl font-sora font-bold text-background mb-6">Informações de Contato</h3>
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <LocationMarkerIcon className="w-8 h-8 text-secondary" />
                        <span className="text-gray-200">Rua Fictícia, 123, Centro<br/>Cidade, Estado - CEP 12345-678</span>
                    </div>
                     <div className="flex items-center gap-4">
                        <PhoneIcon className="w-8 h-8 text-secondary" />
                        <span className="text-gray-200">(11) 98765-4321</span>
                    </div>
                     <div className="flex items-center gap-4">
                        <MailIcon className="w-8 h-8 text-secondary" />
                        <span className="text-gray-200">contato@midwest.com.br</span>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;