import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Award, BookOpen, GraduationCap, FileText } from 'lucide-react';
import { teachersData } from '../data/mockData';

export const TeacherDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const teacher = teachersData.find(item => item.id === parseInt(id || '0'));

  if (!teacher) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-800 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            O'qituvchi topilmadi
          </h1>
          <Link 
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            O'qituvchilar sahifasiga qaytish
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-800 pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
            O'qituvchilar sahifasiga qaytish
          </Link>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="relative">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-48 h-48 rounded-2xl object-cover border-4 border-white dark:border-gray-600"
                />
                <div className="absolute -bottom-4 -right-4">
                  <div className="bg-blue-600 text-white p-3 rounded-full">
                    <Award className="w-6 h-6" />
                  </div>
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {teacher.name}
                </h1>
                <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-4">
                  {teacher.position}
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  {teacher.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex items-center justify-center md:justify-start">
                    <Award className="w-5 h-5 text-orange-500 mr-2" />
                    <span className="text-gray-700 dark:text-gray-300">{teacher.specialization}</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start">
                    <GraduationCap className="w-5 h-5 text-green-500 mr-2" />
                    <span className="text-gray-700 dark:text-gray-300">{teacher.experience}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={`mailto:${teacher.email}`}
                    className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Email yuborish
                  </a>
                  <a 
                    href={`tel:${teacher.phone}`}
                    className="flex items-center justify-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Qo'ng'iroq qilish
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <GraduationCap className="w-6 h-6 text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Ta'lim</h3>
              </div>
              <ul className="space-y-3">
                {teacher.education.map((edu, index) => (
                  <li key={index} className="text-gray-700 dark:text-gray-300 flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {edu}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <BookOpen className="w-6 h-6 text-green-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Darslar</h3>
              </div>
              <ul className="space-y-3">
                {teacher.courses.map((course, index) => (
                  <li key={index} className="text-gray-700 dark:text-gray-300 flex items-start">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {course}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 md:col-span-2">
              <div className="flex items-center mb-4">
                <FileText className="w-6 h-6 text-purple-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Nashrlar</h3>
              </div>
              <ul className="space-y-3">
                {teacher.publications.map((publication, index) => (
                  <li key={index} className="text-gray-700 dark:text-gray-300 flex items-start">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {publication}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};