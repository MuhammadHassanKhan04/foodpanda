
import React from 'react';
import { Link } from 'react-router-dom';

const IN_APP_ADS = [
  {
    title: "Homescreen ad",
    text: "Reach millions of customers at the beginning of their purchase journey",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_homescreen-edited.png"
  },
  {
    title: "Order tracking page ad",
    text: "Drive engagement and results without disrupting their ordering experience",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_tracking-1-edited.png"
  },
  {
    title: "Shopping ad",
    text: "Boost conversion on pandamart and foodpanda shops",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_citrus-ad-1-edited.png"
  }
];

const PILL_SLIDER = [
  {
    title: "Full-page pop-up",
    text: "Engage foodpanda customers through high-impact, disruptive formats",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_full-page-takeover-900x602.png"
  },
  {
    title: "Carousel banner",
    text: "A unique solution that helps drive consideration & conversion for brands",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_carousel-900x602.png"
  },
  {
    title: "Cart upsell",
    text: "Tap into the big spending appetitte and capture impulse purchases",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_cart-upsell-900x603.png"
  },
  {
    title: "Payment switch",
    text: "Become a foodpanda payment provider of choice at checkout",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_payment-switch-900x603.png"
  }
];

const OFF_APP_SOLUTIONS = [
  {
    title: "Marketing channels",
    text: "Extend your reach with foodpanda’s digital networks",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_marketing-channels.png"
  },
  {
    title: "Rider bags",
    text: "Put your brand in the fast lane with O2O campaigns",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_rider-bags.png"
  },
  {
    title: "Product sampling",
    text: "Boost product awareness and drive sales",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/09/jpeg-optimizer_product-sampling.png"
  }
];

const PandaAdsSolutions: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white">
      {/* Hero */}
      <section className="bg-[#F5F5F6] py-24">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-8 leading-tight">
            Boost your brand with our <br />retail media solutions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Harness the power of first-party retail data to connect with millions of high-value customers within and beyond the app.
          </p>
        </div>
      </section>

      {/* In-app Display Ads */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-20 text-gray-900">
            Reach high-value customers <br />with in-app display ads
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {IN_APP_ADS.map((ad, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl mb-10 w-full aspect-[3/4]">
                  <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{ad.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{ad.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pills Slider Section */}
      <section className="py-24 bg-[#F5F5F6]">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-20 text-gray-900">
            Boost in-app consideration and conversions
          </h2>
          <div className="space-y-12">
            {PILL_SLIDER.map((pill, idx) => (
              <div key={idx} className="bg-white rounded-[3rem] overflow-hidden shadow-lg flex flex-col md:flex-row items-center min-h-[400px]">
                <div className="md:w-1/2 p-12 md:p-20">
                  <h3 className="text-3xl font-extrabold mb-6 text-gray-900">{pill.title}</h3>
                  <p className="text-xl text-gray-600 leading-relaxed">{pill.text}</p>
                </div>
                <div className="md:w-1/2 h-full min-h-[300px] w-full">
                  <img src={pill.image} alt={pill.title} className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Off-app Solutions */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-20 text-gray-900">
            Amplify your campaigns <br />with off-app advertising solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {OFF_APP_SOLUTIONS.map((sol, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="rounded-[2.5rem] overflow-hidden shadow-xl mb-10 w-full aspect-square">
                  <img src={sol.image} alt={sol.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{sol.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{sol.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Media Kit CTA */}
      <section className="py-24 bg-[#F5F5F6]">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-2/3">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">Get your custom<br />panda ads media kit</h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Share your next campaign with us and receive a tailored media kit straight to your inbox – easy peasy!
              </p>
              <Link to="/panda-ads/media-kit" className="bg-panda text-white px-10 py-4 rounded-md font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all inline-block shadow-lg">
                Get started
              </Link>
            </div>
            <div className="md:w-1/3">
              <img src="https://pandaads.foodpanda.com/wp-content/uploads/2024/11/rocket-800-min.png" alt="Rocket" className="w-full h-auto" />
            </div>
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

export default PandaAdsSolutions;
