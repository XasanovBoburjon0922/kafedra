import React from 'react';
import { Phone, Send, Instagram, Youtube } from 'lucide-react';
import { aboutSection } from '../data/mockData';

export const About: React.FC = () => {
  const getContactIcon = (iconName: string) => {
    switch (iconName) {
      case 'phone': return <Phone className="w-5 h-5" />;
      case 'send': return <Send className="w-5 h-5" />;
      case 'instagram': return <Instagram className="w-5 h-5" />;
      case 'youtube': return <Youtube className="w-5 h-5" />;
      default: return null;
    }
  };

  const getContactColor = (iconName: string) => {
    switch (iconName) {
      case 'phone': return 'bg-gray-600 hover:bg-gray-700';
      case 'send': return 'bg-blue-500 hover:bg-blue-600';
      case 'instagram': return 'bg-pink-500 hover:bg-pink-600';
      case 'youtube': return 'bg-red-500 hover:bg-red-600';
      default: return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-teal-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight">{aboutSection.title}</h2>
          <p className="text-2xl text-blue-300 font-semibold mb-6">{aboutSection.subtitle}</p>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">{aboutSection.description}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={aboutSection.teamImage}
              alt="TATU Team"
              className="w-full h-96 object-cover transform hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>

          <div className="space-y-8">
            <h4 className="text-3xl font-bold mb-6">Biz bilan bog'laning</h4>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {aboutSection.contacts.map((contact, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 shadow-md"
                >
                  <div className={`p-3 rounded-full text-white ${getContactColor(contact.icon)} shadow-sm`}>
                    {getContactIcon(contact.icon)}
                  </div>
                  <div>
                    <p className="text-sm text-gray-300">{contact.label}</p>
                    <p className="font-medium text-white">{contact.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-6 justify-center lg:justify-start">
              <button className="flex items-center space-x-2 bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 shadow-md">
                <Phone className="w-5 h-5" />
                <span>+998 (71) 203 44 44</span>
              </button>
              <button className="flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200 shadow-md">
                <Send className="w-5 h-5" />
                <span>Telegram</span>
              </button>
              <button className="flex items-center space-x-2 bg-pink-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-pink-600 transition-colors duration-200 shadow-md">
                <Instagram className="w-5 h-5" />
                <span>Instagram</span>
              </button>
              <button className="flex items-center space-x-2 bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200 shadow-md">
                <Youtube className="w-5 h-5" />
                <span>YouTube</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};