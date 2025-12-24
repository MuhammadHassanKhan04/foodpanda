
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Linkedin, Instagram, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1f2937] text-white pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link to="/">
            <img 
              src="https://www.foodpanda.com/wp-content/uploads/2023/06/foodpanda_logo_2023.svg" 
              alt="foodpanda" 
              className="h-10 w-auto brightness-0 invert"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
          {/* Column 1 */}
          <div>
            <h4 className="text-lg font-bold mb-6">Navigate</h4>
            <ul className="space-y-4 text-gray-300 text-sm font-semibold">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/newsroom" className="hover:text-white transition-colors">Newsroom</Link></li>
              <li><Link to="/panda-ads" className="hover:text-white transition-colors">panda ads</Link></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-lg font-bold mb-6">Collaborate</h4>
            <ul className="space-y-4 text-gray-300 text-sm font-semibold">
              <li><Link to="/careers" className="hover:text-white transition-colors">Explore careers</Link></li>
              <li><Link to="/partners" className="hover:text-white transition-colors">Become a partner</Link></li>
              <li><Link to="/partners" className="hover:text-white transition-colors">Feed your team</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-lg font-bold mb-6">Follow us on</h4>
            <div className="flex space-x-6">
              <a href="https://facebook.com" target="_blank" className="p-2 bg-gray-700 rounded-full hover:bg-panda transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" className="p-2 bg-gray-700 rounded-full hover:bg-panda transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" className="p-2 bg-gray-700 rounded-full hover:bg-panda transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>Copyright © 2025 foodpanda</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-panda p-3 rounded-md shadow-lg hover:bg-opacity-80 transition-all z-40 group"
      >
        <ArrowUp className="h-6 w-6 text-white group-hover:-translate-y-1 transition-transform" />
      </button>
    </footer>
  );
};

export default Footer;
