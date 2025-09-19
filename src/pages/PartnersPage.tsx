import React from 'react';
import { ExternalLink, Calendar, Building } from 'lucide-react';
import { partnersData } from '../data/mockData';

export const PartnersPage: React.FC = () => {
  return (
    <section id='partners'>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Bizning Hamkorlarimiz
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Dunyoning yetakchi kompaniyalari bilan hamkorlikda ta'lim sifatini oshiramiz
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnersData.map((partner) => (
              <div
                key={partner.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="text-center mb-6">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-20 h-20 mx-auto rounded-xl object-cover mb-4 group-hover:scale-110 transition-transform duration-300"
                  />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {partner.name}
                  </h3>
                  <div className="flex items-center justify-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <Building className="w-4 h-4 mr-2" />
                    {partner.partnership_type}
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-2" />
                    {partner.since} yildan beri
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6 text-center">
                  {partner.description}
                </p>

                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 group/link"
                >
                  Veb-saytga o'tish
                  <ExternalLink className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform duration-200" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};