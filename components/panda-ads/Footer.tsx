
import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';

const PandaAdsFooter: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <img 
            src="https://pandaads.foodpanda.com/wp-content/themes/wp-delivery-hero-core-v2/assets/img/foodpanda/logos/logo-white.svg" 
            alt="foodpanda" 
            className="h-10 w-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800 pb-16">
          <div>
            <h4 className="text-xl font-bold mb-6">Our company</h4>
            <ul className="space-y-3 text-gray-400 font-semibold">
              <li><Link to="/about" className="hover:text-white transition-colors">About foodpanda</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">panda ads</h4>
            <ul className="space-y-3 text-gray-400 font-semibold">
              <li><Link to="/panda-ads/solutions" className="hover:text-white transition-colors">Retail media solutions</Link></li>
              <li><Link to="/panda-ads/media-kit" className="hover:text-white transition-colors">Media kit generator</Link></li>
              <li><Link to="/panda-ads/insights" className="hover:text-white transition-colors">Industry Insights</Link></li>
              <li><Link to="/newsroom" className="hover:text-white transition-colors">Newsroom</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">Follow us on</h4>
            <a href="https://linkedin.com" target="_blank" className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors font-bold">
              <Linkedin className="h-6 w-6" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="mt-10 text-center md:text-left">
          <p className="text-gray-500 text-sm font-semibold">Copyright © 2025 foodpanda</p>
        </div>
      </div>
    </footer>
  );
};

export default PandaAdsFooter;
