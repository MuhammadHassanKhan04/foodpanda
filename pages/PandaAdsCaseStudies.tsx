
import React from 'react';
import { Link } from 'react-router-dom';

const CASE_STORIES = [
  {
    category: "CPG | AWARENESS & SALES",
    title: "Driving growth: Coca-Cola leveraged retail media channels to boost sales",
    text: "While The Coca-Cola Company has numerous ongoing partnerships with foodpanda in the Philippines, one campaign that really stood out in increasing the brand’s penetration, transactions and sales across online and offline platforms was its #BetterwithCoke campaign on foodpanda.",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_coca-cola-1.jpeg",
    reverse: false
  },
  {
    category: "ENTERTAINMENT | ACQUISITION",
    title: "Amazon Prime Video and foodpanda’s impressive entertainment strategy",
    text: "We have all experienced the combination of binge watching while munching on our favourite snacks and meals during the holiday season. The entertainment giant decided to jump on board foodpanda’s platform to raise the brand’s visibility in the lives of the local people.",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_Screenshot-2024-08-08-at-11.26.00-AM-1024x534.jpeg",
    reverse: true
  },
  {
    category: "CPG | PRODUCT LAUNCH",
    title: "Mars Wrigley found the perfect audience for its new product with panda ads",
    text: "Eclipse mints are made by Mars Wrigley, the world's leading manufacturer of chocolate, chewing gum, mints and fruity confections. When it came to launching a fresh new product in the range in Hong Kong, they knew they needed a fresh and creative solution. That’s where panda ads came in to serve up the right mix of audience targeting and creative media to get consumers buying.",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_PandaAds_Eclipse_Thumbnail_v2-1024x576.jpeg",
    reverse: false
  },
  {
    category: "SPORTS | BRAND AWARENESS",
    title: "Under Armour teamed up with panda ads to drive awareness and brand love",
    text: "Under Armour partnered with panda ads for a situational marketing campaign that took full advantage of the excitement of one of the world’s most-watched sporting events through a full-funnel approach that maximised brand visibility, fan buzz, and connections with audiences at key moments.",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/11/panda_ads_underarmour_customerstory_blogheader-1-1024x576.jpg",
    reverse: true
  }
];

const PandaAdsCaseStudies: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white">
      {/* Hero */}
      <section className="bg-[#F5F5F6] py-24">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-8 leading-tight">
            Discover case studies
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore success stories from our brand partners across verticals like CPG (FMCG), banking & finance, travel, retail, and more.
          </p>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="space-y-32">
            {CASE_STORIES.map((story, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${story.reverse ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 rounded-[2rem] overflow-hidden shadow-xl">
                  <img src={story.image} alt={story.title} className="w-full h-auto hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="w-full md:w-1/2 flex flex-col items-start">
                  <span className="text-panda font-bold uppercase tracking-[0.2em] text-xs mb-4">{story.category}</span>
                  <h3 className="text-3xl font-extrabold mb-6 text-gray-900 leading-tight">{story.title}</h3>
                  <p className="text-gray-600 text-lg mb-10 leading-relaxed">{story.text}</p>
                  <button className="bg-panda text-white px-10 py-4 rounded-md font-bold uppercase tracking-widest text-sm hover:bg-opacity-90 transition-all shadow-md">
                    Read more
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

export default PandaAdsCaseStudies;
