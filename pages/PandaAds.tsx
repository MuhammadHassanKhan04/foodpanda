
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const STATS = [
  { value: "125M", label: "app downloads" },
  { value: "11", label: "markets" },
  { value: "400+", label: "cities" }
];

const FEATURES = [
  {
    title: "Maximise your reach",
    text: "Amplify your campaign by connecting with your target customers right where they shop",
    icon: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_72_New-arrivals.png"
  },
  {
    title: "Engage high-value audiences",
    text: "Leverage our first-party data and advanced targeting to connect with the right audience",
    icon: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_73_Weekly-Highlights_04_.png"
  },
  {
    title: "Get personalised support",
    text: "Achieve your marketing goals and drive growth with personalised support, insights, and more",
    icon: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_56_stationary-1.png"
  }
];

const SOLUTIONS = [
  {
    title: "In-app advertising",
    text: "Increase brand visibility with native display ads across different categories on the foodpanda app",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_in-app-1024x683.png",
    reverse: false
  },
  {
    title: "Off-app advertising",
    text: "Amplify your campaigns with foodpanda, from email marketing and social media to rider bag ads and product sampling",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_panda-ads-website-homepage-off-app-solutions-highres-1024x683.png",
    reverse: true
  },
  {
    title: "Strategic partnerships",
    text: "Execute integrated campaigns for maximum impact, with tailored solutions like vouchers, data partnerships and consumer insights",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_panda-ads-website-homepage-strategic-partnerships-highres-1024x685.png",
    reverse: false
  }
];

const CASE_STUDIES = [
  {
    title: "Coca-Cola leveraged retail media channels to boost sales and drive growth",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_coca-cola-1-900x507.jpeg",
    link: "/newsroom"
  },
  {
    title: "Mars Wrigley finds the perfect audience for its new product with panda ads",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_PandaAds_Eclipse_Thumbnail_v2-900x506.jpeg",
    link: "/newsroom"
  },
  {
    title: "Amazon Prime Video and foodpanda’s impressive entertainment strategy",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_amazon.jpeg",
    link: "/newsroom"
  }
];

const TESTIMONIALS = [
  {
    text: "We were looking for a large APAC-wide partner with premium O&O mobile ad inventory that could connect us to our target audiences. panda ads were able to be that partner and have delivered beyond our campaign's target KPIs.",
    name: "Luke Addison",
    title: "Managing Director",
    logo: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/egentics-Photoroom.png"
  },
  {
    text: "As one of the goals from 2023 was to accelerate quick commerce growth through new activations and media, tapping into panda ads helped us grow our quick commerce business and deliver on our KPIs.",
    name: "Jayson Lopez",
    title: "Senior Media and Digital Marketing Manager",
    logo: "https://pandaads.foodpanda.com/wp-content/uploads/2024/08/Universal-Robina-Logo-1024x576.png"
  },
  {
    text: "The collaboration with foodpanda through panda ads greatly enhanced our customer acquisition initiatives, by capturing our audience's interest and fostering heightened user engagement.",
    name: "Jessica Faye Tan",
    title: "Head of Commercial",
    logo: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/moneymax_owler_20201020_015917_original-1024x261.png"
  }
];

const PandaAds: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white">
      {/* Hero Section */}
      <section 
        className="relative h-[500px] md:h-[650px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://pandaads.foodpanda.com/wp-content/uploads/2024/05/foodpanda-panda-ads.webp')" }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Reach millions <br />with panda ads
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mb-10 leading-relaxed opacity-90">
            Advertise with foodpanda and connect with millions of <br className="hidden md:block" />ready-to-shop customers within and beyond the foodpanda app.
          </p>
          <Link to="/contact" className="bg-white text-panda px-10 py-4 rounded-md font-bold hover:bg-gray-100 transition-all uppercase tracking-wide inline-block shadow-lg">
            Get in touch
          </Link>
        </div>
      </section>

      {/* Brand Stats Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-16 text-gray-900 leading-tight">
            Boost your brand with Asia's largest <br className="hidden md:block" />food and grocery delivery network*
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-7xl md:text-8xl font-extrabold text-gray-900 mb-2">{stat.value}</span>
                <span className="text-xl font-bold text-gray-900 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visibility Features */}
      <section className="py-24 bg-[#F5F5F6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-20">Power up your visibility & engagement</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="text-center flex flex-col items-center group">
                <div className="h-32 flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform duration-300">
                  <img src={feature.icon} alt={feature.title} className="max-h-full w-auto object-contain" />
                </div>
                <h4 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed text-lg">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Solutions Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-24 max-w-4xl mx-auto">
            Customised retail media advertising solutions for your brand's needs
          </h2>
          
          <div className="space-y-32">
            {SOLUTIONS.map((sol, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center gap-16 ${sol.reverse ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 rounded-[2rem] overflow-hidden shadow-2xl">
                  <img src={sol.image} alt={sol.title} className="w-full h-auto hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="w-full md:w-1/2 flex flex-col items-start">
                  <h3 className="text-3xl font-extrabold mb-6 text-gray-900">{sol.title}</h3>
                  <p className="text-gray-600 text-xl mb-10 leading-relaxed">{sol.text}</p>
                  <Link to="/contact" className="bg-panda text-white px-10 py-4 rounded-md font-bold uppercase tracking-wide text-sm hover:bg-opacity-90 transition-all inline-block shadow-md">
                    Explore solutions
                  </Link>
                </div>
              </div>
            ))}

            {/* Additional Targeting Section from Source */}
            <div className={`flex flex-col md:flex-row-reverse items-center gap-16`}>
              <div className="w-full md:w-1/2 rounded-[2rem] overflow-hidden shadow-2xl">
                <img src="https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_audience-targeting-1024x683.png" alt="Targeting" className="w-full h-auto hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="w-full md:w-1/2 flex flex-col items-start">
                <h3 className="text-3xl font-extrabold mb-6 text-gray-900">Go beyond basic targeting with panda ads</h3>
                <p className="text-gray-600 text-xl mb-10 leading-relaxed">
                  Maximise your ROI and connect with a broader, more relevant audience through precise targeting powered by our first-party data.
                </p>
                <Link to="/contact" className="bg-panda text-white px-10 py-4 rounded-md font-bold uppercase tracking-wide text-sm hover:bg-opacity-90 transition-all inline-block shadow-md">
                  Explore solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-[#F5F5F6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-20">Proven impact with panda ads</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {CASE_STUDIES.map((study, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100">
                <div className="h-64 overflow-hidden">
                  <img src={study.image} alt={study.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-10 flex flex-col justify-between flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-10 leading-tight">{study.title}</h3>
                  <Link to={study.link} className="bg-panda text-white text-center py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-opacity-90 transition-all">
                    Read more
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-24 uppercase tracking-widest opacity-80">What our customers are saying</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <p className="text-gray-600 italic text-xl leading-relaxed mb-12 relative">
                  <span className="text-6xl text-panda/20 absolute -top-8 -left-4 font-serif">"</span>
                  {t.text}
                  <span className="text-6xl text-panda/20 absolute -bottom-12 -right-4 font-serif">"</span>
                </p>
                <div className="mt-auto">
                  <p className="font-extrabold text-xl text-gray-900 mb-1">{t.name}</p>
                  <p className="text-gray-500 font-semibold mb-8">{t.title}</p>
                  <div className="h-12 flex items-center justify-center">
                    <img src={t.logo} alt="brand logo" className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 bg-pink-50 border-y border-pink-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Start advertising with panda ads today!</h2>
            <Link to="/contact" className="bg-panda text-white px-12 py-5 rounded-md font-bold uppercase tracking-widest shadow-xl hover:scale-105 transition-all inline-block">
              Get in touch!
            </Link>
          </div>
        </div>
      </section>

      {/* Partner Brands Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-24 text-gray-900">Brands excelling with us</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-12 items-center">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((i) => (
              <div key={i} className="flex justify-center group">
                <img 
                  src={`https://pandaads.foodpanda.com/wp-content/uploads/2024/08/${i}.png`} 
                  alt={`Brand logo ${i}`} 
                  className="max-h-16 w-auto grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 cursor-pointer transform group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-gray-50 py-4">
        <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">*outside of China</p>
      </div>
    </div>
  );
};

export default PandaAds;
