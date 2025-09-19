import React from 'react';
import { Link } from 'react-router-dom';
import { User, Award, Calendar } from 'lucide-react';
import { teachersData } from '../data/mockData';

export const Teachers: React.FC = () => {
  return (
    <section id="teachers" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <User className="w-8 h-8 text-blue-600 mr-3" />
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">O'qituvchilarimiz</h2>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Bizning malakali o'qituvchilar jamoasi bilan tanishing</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachersData.map((teacher) => (
            <div 
              key={teacher.id}
              className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative mb-6">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white dark:border-gray-600 group-hover:scale-105 transition-transform duration-300 shadow-md"
                />
                <div className="absolute -bottom-2 right-1/2 transform translate-x-1/2">
                  <div className="bg-blue-600 text-white p-2 rounded-full shadow-sm">
                    <Award className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {teacher.name}
              </h3>
              
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                {teacher.position}
              </p>
              
              <div className="space-y-2 mb-4 text-sm text-gray-600 dark:text-gray-300">
                <p className="flex items-center justify-center">
                  <Award className="w-4 h-4 mr-2 text-orange-500" />
                  {teacher.specialization}
                </p>
                <p className="flex items-center justify-center">
                  <Calendar className="w-4 h-4 mr-2 text-green-500" />
                  {teacher.experience}
                </p>
              </div>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-3">
                {teacher.description}
              </p>
              
              <Link 
                to={`/teachers/${teacher.id}`}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200 inline-block text-center shadow-sm"
              >
                Batafsil
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};