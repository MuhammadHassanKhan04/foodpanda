
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Globe, Menu, X, ChevronDown } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Newsroom', path: '/newsroom' },
    { name: 'Partners', path: '/partners' },
    { name: 'panda ads', path: '/panda-ads' },
    { name: 'Contact', path: '/contact' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src="https://www.foodpanda.com/wp-content/uploads/2023/06/foodpanda_logo_2023.svg" 
              alt="foodpanda" 
              className="h-8 md:h-10 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`text-sm font-semibold transition-colors ${location.pathname === item.path ? 'text-panda' : 'text-gray-900 hover:text-panda'}`}
              >
                {item.name}
              </Link>
            ))}

            {/* Location Selector */}
            <div className="relative group cursor-pointer flex items-center text-sm font-semibold text-gray-900 hover:text-panda">
              Choose location
              <ChevronDown className="ml-1 h-4 w-4" />
              <div className="absolute right-0 top-full mt-2 w-48 bg-white shadow-xl rounded-md border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <ul className="py-2">
                  {['Bangladesh', 'Cambodia', 'Hong Kong', 'Laos', 'Malaysia', 'Myanmar', 'Pakistan', 'Philippines', 'Singapore', 'Taiwan', 'Thailand'].map(loc => (
                    <li key={loc}>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-panda hover:text-white transition-colors">{loc}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <div className={`relative flex items-center transition-all duration-300 ${isSearchOpen ? 'w-48' : 'w-10'}`}>
              {isSearchOpen && (
                <input 
                  type="text" 
                  autoFocus
                  onBlur={() => setIsSearchOpen(false)}
                  placeholder="Search" 
                  className="w-full pl-4 pr-10 py-1 rounded-full border border-gray-300 focus:outline-none focus:border-panda text-sm"
                />
              )}
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-gray-900 hover:text-panda transition-colors absolute right-0"
              >
                <Search className={`h-5 w-5 ${isSearchOpen ? 'text-panda' : ''}`} />
              </button>
            </div>

            <button className="hidden sm:flex items-center space-x-1 text-sm font-semibold text-gray-900">
              <Globe className="h-5 w-5" />
              <span>en</span>
            </button>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-900"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="px-4 pt-2 pb-6 bg-gray-50 space-y-2">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className={`block px-3 py-2 text-base font-semibold rounded-md ${location.pathname === item.path ? 'bg-white text-panda' : 'text-gray-900 hover:bg-white hover:text-panda'}`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
