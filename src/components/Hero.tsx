import React from 'react';
import { Facebook, Instagram, Youtube, Send } from 'lucide-react';
import { heroContent } from '../data/mockData';

export const Hero: React.FC = () => {
  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook': return <Facebook className="w-5 h-5" />;
      case 'instagram': return <Instagram className="w-5 h-5" />;
      case 'youtube': return <Youtube className="w-5 h-5" />;
      case 'send': return <Send className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1557683311-eac6c5147f9a?auto=format&fit=crop&q=80&w=1200"
          alt="TATU Building"
          className="w-full h-full object-cover filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/70 to-teal-800/80"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight">{heroContent.title}</h1>
            <p className="text-2xl text-blue-100 mb-6 font-semibold">{heroContent.subtitle}</p>
            <p className="text-lg text-blue-50 mb-8 leading-relaxed max-w-xl">{heroContent.description}</p>

            <div className="mb-8">
              <p className="text-blue-200 mb-4 font-medium">{heroContent.followText}</p>
              <div className="flex flex-wrap gap-4">
                {heroContent.socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="flex items-center justify-center w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 hover:scale-105 backdrop-blur-sm shadow-md"
                  >
                    {getSocialIcon(social.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* University Image */}
          <div className="relative">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600"
                alt="University Building"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
              <div className="mt-6 p-6 bg-white/5 rounded-xl border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-2">Muhammad al-Xorazmiy</h3>
                <p className="text-blue-100 leading-relaxed">
                  Al-Xorazmiy merosini davom ettirib, zamonaviy axborot texnologiyalari sohasida yetakchi mutaxassislar tayyorlaymiz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};