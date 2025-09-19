import React from 'react';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl flex items-center justify-center shadow-md">
                <img src="./src/assets/images.jpg" alt="" className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight">Toshkent Axborot Texnologiyalari Universiteti</h3>
                <p className="text-gray-400">Multimedia Kafedrasi</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">Innovatsion ta'lim va tadqiqotlar orqali kelajak mutaxassislarini tayyorlaymiz.</p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition-colors duration-300 shadow-sm">
                <Phone className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-green-600 transition-colors duration-300 shadow-sm">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-red-600 transition-colors duration-300 shadow-sm">
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Talabalar uchun</h4>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-200 flex items-center group">
                  Ilmiy ishlar
                  <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">O'quv rejalar</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">Elektron kutubxona</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">Amaliyot</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Bog'lanish</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-1" />
                <p className="text-gray-300">Toshkent shahar, Amir Temur ko'chasi, 108-uy</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:info@tatu.uz" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  info@tatu.uz
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <a href="tel:+998712344456" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  +998 71 234 56 78
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Toshkent Axborot Texnologiyalari Universiteti. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
              Maxfiylik siyosati
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
              Foydalanish shartlari
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};