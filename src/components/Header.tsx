import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun, User } from 'lucide-react';
import { navigationItems } from '../data/mockData';

interface HeaderProps {
  isDark: boolean;
  toggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDark, toggleDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDetailOrListPage = (path: string) => {
    return /^\/news(\/[^/]+)?$/.test(path) || /^\/teachers(\/[^/]+)?$/.test(path);
  };

  const hashToPath = (href: string) => {
    const hashMap = {
      '#home': '/',
      '#partners': '/',
      '#about': '/',
      '#contact': '/',
      '#teachers': '/',
      '#news': '/',
    };
    return hashMap[href] || href;
  };

  const isActive = (href: string) => {
    const currentPath = location.pathname;
    const currentHash = location.hash;

    if (isDetailOrListPage(href)) {
      return currentPath === href;
    }

    return currentHash === href;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    if (isDetailOrListPage(href)) {
      navigate(href);
      setIsMobileMenuOpen(false);
      return;
    }

    const basePath = hashToPath(href);
    const hash = href;

    if (location.pathname !== basePath) {
      navigate(basePath + hash);
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 0);
    } else {
      // Update hash and scroll
      window.history.pushState(null, '', hash || basePath);
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? `bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg ${isDark ? 'border-gray-700' : 'border-gray-200'} border-b`
        : 'bg-transparent'
      }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl flex items-center justify-center">
              <img src="./src/assets/images.jpg" alt="" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">TATU</h1>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm font-medium transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-400 ${isActive(item.href)
                    ? 'text-blue-600 dark:text-blue-400'
                    : ''
                  } ${isScrolled
                    ? 'text-gray-700 dark:text-gray-300'
                    : 'text-white hover:text-blue-200'
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors duration-200 ${isScrolled
                  ? 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  : 'text-white hover:bg-white/10'
                }`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button className={`hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isScrolled
                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100'
                : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
              }`}>
              <User className="w-4 h-4" />
              <span>Login</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors duration-200 ${isScrolled
                  ? 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  : 'text-white hover:bg-white/10'
                }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4 py-4">
            <nav className="space-y-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block w-full text-left px-4 py-3 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200 ${isActive(item.href)
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-gray-700 dark:text-gray-300'
                    }`}
                >
                  {item.label}
                </Link>
              ))}
              <button className="flex items-center space-x-2 w-full px-4 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium mt-4">
                <User className="w-4 h-4" />
                <span>Login</span>
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};