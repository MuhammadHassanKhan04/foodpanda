
import React from 'react';
import { Link } from 'react-router-dom';

const INSIGHTS_CARDS = [
  {
    title: "Whitepaper: Retail media – the revolution of advertising in Asia",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_Screenshot-2024-06-20-at-10.45.27 AM-copy-900x506.jpeg",
    buttonText: "Download"
  },
  {
    title: "Report: Delivery & retail trends in APAC 2023",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_Screenshot-2024-09-13-at-10.44.51-AM-900x507.jpeg",
    buttonText: "Download"
  }
];

const PandaAdsInsights: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white">
      {/* Hero */}
      <section className="bg-[#F5F5F6] py-24">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-8 leading-tight">
            Discover the latest insights
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Tap into the pulse of the advertising industry with the latest trends and consumer insights.
          </p>
        </div>
      </section>

      {/* Insights Grid */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {INSIGHTS_CARDS.map((card, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] overflow-hidden shadow-lg flex flex-col border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-10 flex flex-col justify-between flex-grow">
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-10 leading-tight">{card.title}</h3>
                  <button className="bg-panda text-white text-center py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-opacity-90 transition-all shadow-md">
                    {card.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-panda text-white">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <h2 className="text-3xl md:text-4xl font-extrabold">Start advertising with panda ads today!</h2>
            <Link to="/contact" className="bg-white text-panda px-12 py-5 rounded-md font-bold uppercase tracking-widest shadow-xl hover:scale-105 transition-all inline-block">
              Get in touch!
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PandaAdsInsights;
