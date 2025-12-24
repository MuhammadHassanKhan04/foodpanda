
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const NEWS_DATA = [
  {
    id: 1,
    category: 'Merchants',
    title: 'foodpanda strengthens merchant care with record onboarding milestone in Asia',
    date: '17.12.2025',
    image: 'https://picsum.photos/seed/news1/600/400'
  },
  {
    id: 2,
    category: 'Press Releases',
    title: 'foodpanda expands ‘panda hearts’ programme, reports 30% drop in rider accidents',
    date: '25.11.2025',
    image: 'https://picsum.photos/seed/news2/600/400'
  },
  {
    id: 3,
    category: 'Business',
    title: 'foodpanda brings unmatched value to pandapro members with ride-hailing partnerships',
    date: '21.11.2025',
    image: 'https://picsum.photos/seed/news3/600/400'
  },
  {
    id: 4,
    category: 'Press Releases',
    title: 'foodpanda Singapore strengthens support for delivery partners through signed MOU',
    date: '25.04.2025',
    image: 'https://picsum.photos/seed/news4/600/400'
  }
];

const NewsSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % NEWS_DATA.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + NEWS_DATA.length) % NEWS_DATA.length);

  return (
    <div className="relative group">
      <div className="overflow-hidden rounded-2xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {NEWS_DATA.map((item) => (
            <div key={item.id} className="min-w-full relative h-[450px]">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 md:p-12">
                <span className="text-white/80 font-bold mb-2 uppercase tracking-wider text-xs">{item.category}</span>
                <h3 className="text-white text-2xl md:text-3xl font-bold mb-4 max-w-2xl leading-tight">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="flex justify-center mt-6 space-x-2">
        {NEWS_DATA.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setCurrentIndex(i)}
            className={`h-2 rounded-full transition-all ${currentIndex === i ? 'w-8 bg-panda' : 'w-2 bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsSlider;
