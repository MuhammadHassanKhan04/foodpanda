
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const FEATURED_NEWS = [
  {
    category: 'Merchants',
    date: '17 Dec 2025',
    title: 'foodpanda strengthens merchant care with record onboarding milestone in Asia',
    image: 'https://www.foodpanda.com/wp-content/uploads/2025/12/EDW_0166-1.jpg',
    link: '#'
  },
  {
    category: 'Press Releases',
    date: '25 Nov 2025',
    title: 'foodpanda expands ‘panda hearts’ programme, reports 30% drop in rider accidents across Asia',
    image: 'https://www.foodpanda.com/wp-content/uploads/2025/11/Key-KV.jpg',
    link: '#'
  },
  {
    category: 'Business',
    date: '21 Nov 2025',
    title: 'foodpanda brings unmatched value to pandapro members with one-of-a-kind ride-hailing partnerships across Asia',
    image: 'https://www.foodpanda.com/wp-content/uploads/2025/12/Ride_Hailing_Release___Key_Visual-v2.jpg',
    link: '#'
  }
];

const CATEGORIES = [
  "All", "Business", "Campaigns", "Editorials", "Food delivery", "Infographics", 
  "Merchants", "panda ads", "pandago", "Press Releases", "Q-commerce", "Riders", "Tech"
];

const GRID_NEWS = [
  {
    region: 'APAC',
    date: '17.12.2025',
    title: 'foodpanda strengthens merchant care with record onboarding milestone in Asia',
    image: 'https://www.foodpanda.com/wp-content/uploads/2025/12/EDW_0166-1.jpg'
  },
  {
    region: 'APAC',
    date: '25.11.2025',
    title: 'foodpanda expands ‘panda hearts’ programme, reports 30% drop in rider accidents across Asia',
    image: 'https://www.foodpanda.com/wp-content/uploads/2025/11/Key-KV.jpg'
  },
  {
    region: 'APAC',
    date: '21.11.2025',
    title: 'foodpanda brings unmatched value to pandapro members with one-of-a-kind ride-hailing partnerships across Asia',
    image: 'https://www.foodpanda.com/wp-content/uploads/2025/12/Ride_Hailing_Release___Key_Visual-v2.jpg'
  },
  {
    region: 'Singapore',
    date: '25.04.2025',
    title: 'foodpanda Singapore strengthens support for delivery partners through signed MOU with NDCA',
    image: 'https://www.foodpanda.com/wp-content/uploads/2025/04/Image-1-scaled-e1745809628641.jpg'
  },
  {
    region: 'APAC',
    date: '31.01.2025',
    title: 'foodpanda delivered 2024',
    image: 'https://www.foodpanda.com/wp-content/uploads/2024/10/website_banner_1440x480px.webp'
  },
  {
    region: 'APAC',
    date: '23.10.2024',
    title: 'foodpanda Partners with Fiserv to Enable More Streamlined and Secure eCommerce Payments Across Asia',
    image: 'https://www.foodpanda.com/wp-content/uploads/2024/10/fp-about-2.webp'
  }
];

const Newsroom: React.FC = () => {
  const [activeHero, setActiveHero] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAllCategories, setShowAllCategories] = useState(false);

  const nextHero = () => setActiveHero((prev) => (prev + 1) % FEATURED_NEWS.length);
  const prevHero = () => setActiveHero((prev) => (prev - 1 + FEATURED_NEWS.length) % FEATURED_NEWS.length);

  return (
    <div className="animate-fade-in bg-white">
      {/* Featured Header Slider */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-4xl font-extrabold mb-8 text-gray-900">Press Releases</h1>
        <div className="relative group overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
          <div className="flex flex-col md:flex-row min-h-[450px]">
            {/* Image Side */}
            <div className="md:w-1/2 order-1 md:order-2 h-64 md:h-auto">
              <img 
                src={FEATURED_NEWS[activeHero].image} 
                alt={FEATURED_NEWS[activeHero].title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>
            
            {/* Text Side */}
            <div className="md:w-1/2 order-2 md:order-1 p-8 md:p-16 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-panda font-bold uppercase tracking-wider text-xs">{FEATURED_NEWS[activeHero].category}</span>
                  <span className="text-gray-400 text-sm">{FEATURED_NEWS[activeHero].date}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                  {FEATURED_NEWS[activeHero].title}
                </h2>
              </div>

              {/* Slider Nav */}
              <div className="flex items-center space-x-4 mt-8">
                <button 
                  onClick={prevHero}
                  className="p-2 text-gray-400 hover:text-panda transition-colors"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button 
                  onClick={nextHero}
                  className="p-2 text-gray-400 hover:text-panda transition-colors"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Discovery Bar */}
      <section className="bg-white border-y border-gray-100 sticky top-16 md:top-20 z-30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h3 className="text-xl font-bold whitespace-nowrap">Discover latest news</h3>
            
            <div className="flex flex-wrap items-center justify-end gap-2">
              {(showAllCategories ? CATEGORIES : CATEGORIES.slice(0, 6)).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                    activeCategory === cat 
                      ? 'bg-gray-900 text-white border-gray-900' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-panda hover:text-panda'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button 
                onClick={() => setShowAllCategories(!showAllCategories)}
                className="px-4 py-2 rounded-full text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50"
              >
                {showAllCategories ? 'Show less' : 'Show more'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {GRID_NEWS.map((news, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-panda font-bold uppercase text-xs tracking-widest">{news.region}</span>
                    <h3 className="mt-4 text-lg font-bold text-gray-900 group-hover:text-panda transition-colors line-clamp-3">
                      {news.title}
                    </h3>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <span className="text-gray-400 text-sm font-semibold">{news.date}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center items-center space-x-2">
            {[1, 2, 3, 4, '...', 13].map((page, i) => (
              <button
                key={i}
                className={`w-10 h-10 rounded-md flex items-center justify-center font-bold text-sm transition-colors ${
                  page === 1 
                    ? 'bg-panda text-white' 
                    : page === '...' 
                      ? 'text-gray-400 cursor-default' 
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Newsroom;
