
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react';

const REGIONAL_PARTNERS = [
  {
    country: "Malaysia",
    title: "Are you ready to reach more customers?",
    text: "Don't miss out on earnings. Join foodpanda to reach more customers and increase revenue.",
    image: "https://www.foodpanda.com/wp-content/uploads/2025/07/mehdi-ben-BOhxVT-VCRs-unsplash-900x600.webp"
  },
  {
    country: "Philippines",
    title: "Are you ready to expand your reach and connect with new customers?",
    text: "Let more customers find you. Partner with foodpanda and increase online visibility.",
    image: "https://www.foodpanda.com/wp-content/uploads/2025/07/sj-Q4aFSPmYjNE-unsplash-900x600.webp"
  },
  {
    country: "Singapore",
    title: "Are you ready to reach new customers?",
    text: "Boost your profits. Get more orders and better margins when you partner with foodpanda.",
    image: "https://www.foodpanda.com/wp-content/uploads/2025/07/abillion-97i3-900x600.webp"
  },
  {
    country: "Hong Kong",
    title: "Would you like to increase your customer base and brand reach?",
    text: "foodpanda's campaigns and offers puts your restaurant in front of thousands of customers.",
    image: "https://www.foodpanda.com/wp-content/uploads/2025/07/mche-lee-kGA-900x600.webp"
  }
];

const WHY_PARTNER = [
  { title: "REACH NEW CUSTOMERS", image: "https://www.foodpanda.com/wp-content/uploads/2025/07/Riders_C-SM_photo_static_horizontal_retouch-batch-2_V02_SJ-900x600.webp" },
  { title: "BOOST YOUR ORDER VOLUME", image: "https://www.foodpanda.com/wp-content/uploads/2021/05/foodpanda-3-scaled-1-900x596.jpg" },
  { title: "DRIVE MORE SALES", image: "https://www.foodpanda.com/wp-content/uploads/2023/02/foodpanda-home-2-900x506.jpg" },
  { title: "INCREASE CUSTOMER SATISFACTION", image: "https://www.foodpanda.com/wp-content/uploads/2021/09/【新聞圖片3】foodpanda-精選多家高人氣烤肉餐廳，經典美食一鍵到府幫你解解饞！-1-900x600.jpg" }
];

const STEPS = [
  { 
    id: 1, 
    text: "The customer adds their delivery address in the app or on the website and then selects a store or restaurant in their area.",
    icon: "https://www.foodpanda.com/wp-content/uploads/2025/07/foodora-partners-design2-83x90-1.webp"
  },
  { 
    id: 2, 
    text: "You accept the order with the reading tablet and prepare it for the collection time.",
    icon: "https://www.foodpanda.com/wp-content/uploads/2025/07/foodora-design-riders-1-90x72-1.webp"
  },
  { 
    id: 3, 
    text: "A rider will come to you at the specified time and collect the order. It is then delivered directly to the customer!",
    icon: "https://www.foodpanda.com/wp-content/uploads/2025/07/independence-74x90-1.webp"
  },
  { 
    id: 4, 
    text: "Twice per month you receive payments for the orders you have received via foodora. You automatically receive sales statistics.",
    icon: "https://www.foodpanda.com/wp-content/uploads/2025/07/income-74x90-1.webp"
  }
];

const FAQS = [
  { 
    q: "How can I receive orders?", 
    a: "There are two ways to receive orders. Via a tablet, or if you have some kind of restaurant software (POS provider), it is also possible to connect it. In this case, indicate this during the connection process." 
  },
  { 
    q: "Are there any costs if I register on the site?", 
    a: "There is no cost for registering on the site. foodpanda only charges a commission if a sale has taken place. So you only have to pay when you sell something." 
  },
  { 
    q: "What are the opening hours like?", 
    a: "Choose your specific opening hours and temporarily close our service if you have a lot to do. We are there when you need us!" 
  }
];

const Partners: React.FC = () => {
  const [activePartner, setActivePartner] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="animate-fade-in bg-white">
      {/* Hero */}
      <section 
        className="relative h-[450px] md:h-[550px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://www.foodpanda.com/wp-content/uploads/2025/07/join-panda-partner-to-grow-restaurant-sales.png')" }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-white">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-8">
            Get more orders with<br />foodpanda
          </h2>
          <Link to="/contact" className="bg-panda text-white px-10 py-4 rounded-md font-bold hover:bg-opacity-90 transition-all uppercase tracking-wide inline-block">
            Become a Partner!
          </Link>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-[#F5F5F6] text-center">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Become a restaurant or local shop partner</h2>
          <p className="text-gray-600 text-lg max-w-4xl mx-auto leading-relaxed">
            Take your business to new heights by partnering with foodpanda, the leading delivery service trusted by businesses large and small. We dare to always go further, helping you reach untapped customer bases, boost order volume, and drive more sales.
          </p>
        </div>
      </section>

      {/* Region Slider */}
      <section className="py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-2xl flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
              <span className="text-panda font-bold uppercase text-sm tracking-widest mb-2">
                {REGIONAL_PARTNERS[activePartner].country}
              </span>
              <h2 className="text-3xl font-extrabold mb-6 text-gray-900 leading-tight">
                {REGIONAL_PARTNERS[activePartner].title}
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {REGIONAL_PARTNERS[activePartner].text}
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Link to="/contact" className="bg-panda text-white px-8 py-3 rounded-md font-bold uppercase text-sm tracking-wide inline-block">
                  Let's get started!
                </Link>
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => setActivePartner((prev) => (prev - 1 + REGIONAL_PARTNERS.length) % REGIONAL_PARTNERS.length)}
                    className="p-2 rounded-full border border-gray-200 text-panda hover:bg-gray-50"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button 
                    onClick={() => setActivePartner((prev) => (prev + 1) % REGIONAL_PARTNERS.length)}
                    className="p-2 rounded-full border border-gray-200 text-panda hover:bg-gray-50"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 h-80 md:h-auto">
              <img 
                src={REGIONAL_PARTNERS[activePartner].image} 
                alt={REGIONAL_PARTNERS[activePartner].country}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold mb-12">Why partner with foodpanda?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {WHY_PARTNER.map((item, idx) => (
              <div 
                key={idx}
                className="relative h-64 rounded-xl overflow-hidden group cursor-pointer"
              >
                <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex items-end">
                  <h4 className="text-white font-extrabold text-sm uppercase leading-tight tracking-wider">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-[#F5F5F6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold mb-16 text-center">How does it work?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
            {STEPS.map((step) => (
              <div key={step.id} className="text-center flex flex-col items-center">
                <div className="h-24 flex items-center justify-center mb-8">
                  <img src={step.icon} alt={step.id.toString()} className="max-h-full h-20 w-auto" />
                </div>
                <h3 className="text-3xl font-extrabold mb-4 text-panda">{step.id}</h3>
                <p className="text-gray-600 font-semibold leading-relaxed px-4">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-[800px] mx-auto px-4">
          <h2 className="text-3xl font-extrabold mb-12 text-center">Have more questions? Check it out here</h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="border-b border-gray-100">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full py-6 flex items-center justify-between text-left group"
                >
                  <span className={`text-xl font-bold transition-colors ${openFaq === i ? 'text-panda' : 'text-gray-900 group-hover:text-panda'}`}>
                    {faq.q}
                  </span>
                  {openFaq === i ? <Minus className="h-6 w-6 text-panda" /> : <Plus className="h-6 w-6 text-gray-400 group-hover:text-panda" />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                  <p className="text-gray-600 text-lg leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
