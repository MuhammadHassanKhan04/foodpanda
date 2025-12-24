
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ChevronDown, Menu, X } from 'lucide-react';

const PandaAdsHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/panda-ads' },
    { name: 'Solutions', path: '/panda-ads/solutions' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/panda-ads" className="flex-shrink-0">
            <img 
              src="https://pandaads.foodpanda.com/wp-content/uploads/2024/06/foodpanda_panda-ads_logo.svg" 
              alt="panda ads" 
              className="h-8 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`text-sm font-bold transition-colors ${location.pathname === item.path ? 'text-panda border-b-2 border-panda pb-1' : 'text-gray-900 hover:text-panda'}`}
              >
                {item.name}
              </Link>
            ))}

            <div className="relative group cursor-pointer text-sm font-bold text-gray-900 hover:text-panda flex items-center">
              Resources <ChevronDown className="ml-1 h-4 w-4" />
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl rounded-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <ul className="py-2">
                  <li><Link to="/panda-ads/insights" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">Insights</Link></li>
                  <li><Link to="/panda-ads/case-studies" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">Case studies</Link></li>
                  <li><Link to="/newsroom" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">Newsroom</Link></li>
                </ul>
              </div>
            </div>

            <div className="relative group cursor-pointer text-sm font-bold text-gray-900 hover:text-panda flex items-center">
              Tools <ChevronDown className="ml-1 h-4 w-4" />
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl rounded-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <ul className="py-2">
                  <li><Link to="/panda-ads/media-kit" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">Media kit generator</Link></li>
                  <li><Link to="/panda-ads/quiz" className="block px-4 py-3 hover:bg-gray-50 text-gray-700">Marketer personality quiz</Link></li>
                </ul>
              </div>
            </div>

            <Link to="/contact" className="bg-panda text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-opacity-90 transition-all">
              Contact us
            </Link>
          </nav>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-900">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6 space-y-4 shadow-xl">
          {navItems.map((item) => (
            <Link key={item.name} to={item.path} onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-gray-900">{item.name}</Link>
          ))}
          <Link to="/panda-ads/insights" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-gray-900">Insights</Link>
          <Link to="/panda-ads/case-studies" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-gray-900">Case Studies</Link>
          <Link to="/panda-ads/media-kit" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-gray-900">Media Kit</Link>
          <Link to="/panda-ads/quiz" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-gray-900">Personality Quiz</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-panda">Contact us</Link>
        </div>
      )}
    </header>
  );
};

export default PandaAdsHeader;
