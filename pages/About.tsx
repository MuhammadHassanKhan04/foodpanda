
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDE_ITEMS = [
  {
    title: "Customers come first",
    text: "We're far more than just swift food delivery. foodpanda enables customers to pick up their takeaway meals, skip boring grocery trips and send parcels. Customer needs are the core and centre of our business.",
    image: "https://www.foodpanda.com/wp-content/uploads/2025/07/fp-about-3.webp"
  },
  {
    title: "Growing with our partners",
    text: "We work with the best restaurants and stores. We support our partners every step of the way and empower their growth. Ready to take your business to the next level?",
    image: "https://www.foodpanda.com/wp-content/uploads/2025/07/fp-about-2.webp"
  },
  {
    title: "Our riders are our heroes",
    text: "We're here to provide exciting opportunities and empower work flexibility. Learn more about our riders' journey or sign up to become one.",
    image: "https://www.foodpanda.com/wp-content/uploads/2025/07/fp-about-4.webp"
  }
];

const VALUES = [
  {
    title: "prioritise, decide, deliver",
    text: "We are disciplined about focusing on what matters. When we face uncertainty, we put considered thought behind our actions and continue to deliver.",
    image: "https://www.foodpanda.com/wp-content/uploads/2024/06/02_prioritise-decide_deliver__500x500.webp"
  },
  {
    title: "start with customer, end with customer",
    text: "We want our consumers, vendors, riders, employees – the customers who make up our ecosystem – to keep coming back to the product, service, and experience we create.",
    image: "https://www.foodpanda.com/wp-content/uploads/2024/06/01_start-with-customer-end-with-customer_500x500.webp"
  },
  {
    title: "own it end-to-end",
    text: "We take pride in our work by delivering on our commitments. When a problem stretches past our areas of responsibility, we bridge the gap and collaborate.",
    image: "https://www.foodpanda.com/wp-content/uploads/2024/06/03_own-it-end-to-end__500x500.webp"
  },
  {
    title: "challenge the status quo",
    text: "Our environment is ever-changing and we meet these changes head-on by adopting a progress-driven mindset. We value diverse inputs and push the envelope.",
    image: "https://www.foodpanda.com/wp-content/uploads/2024/06/04_challenge-the-status-quo__500x500.webp"
  },
  {
    title: "we before me",
    text: "Although we can make a difference individually, we will go further, accomplish more and touch more lives if we do it as one team and one organisation.",
    image: "https://www.foodpanda.com/wp-content/uploads/2024/06/05_we-before-me__500x500.webp"
  },
  {
    title: "plan for tomorrow, focus on today",
    text: "Our environment is ever-changing and we meet these changes head-on by adopting a progress-driven mindset for our customers and ourselves.",
    image: "https://www.foodpanda.com/wp-content/uploads/2024/06/06_plan-for-tomorrow-focus-on-today__500x500.webp"
  }
];

const About: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeValue, setActiveValue] = useState(0);

  return (
    <div className="animate-fade-in bg-white">
      {/* Hero Section */}
      <section 
        className="relative h-[400px] md:h-[500px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://www.foodpanda.com/wp-content/uploads/2025/07/about-foodpanda.webp')" }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-tight">
            About<br />foodpanda
          </h1>
        </div>
      </section>

      {/* Intro Mission Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl md:text-3xl font-bold leading-relaxed text-gray-900 mb-8">
                From food delivery to your daily convenience companion.
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  A subsidiary of Delivery Hero, foodpanda launched in Singapore in 2014 as a food delivery platform. Dedicated to helping customers get their tasty favourites fast, it quickly won the hearts and minds of customers in APAC.
                </p>
                <p>
                  Powered by tech and operational excellence, foodpanda has been growing its quick-commerce footprint in more than 400 cities across 11 markets in Asia – Singapore, Hong Kong, Thailand, Malaysia, Pakistan, Taiwan, Philippines, Bangladesh, Laos, Cambodia, and Myanmar.
                </p>
                <p>
                  Thanks to dedicated partners, riders, and a team united by shared values, foodpanda is now providing millions with a convenient way to get food and groceries in a few taps.
                </p>
              </div>
            </div>
            <div className="hidden lg:block"></div>
          </div>
        </div>
      </section>

      {/* Main Feature Slider */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">{SLIDE_ITEMS[activeSlide].title}</h2>
              <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                {SLIDE_ITEMS[activeSlide].text}
              </p>
              
              <div className="flex items-center space-x-6">
                <button 
                  onClick={() => setActiveSlide((prev) => (prev - 1 + SLIDE_ITEMS.length) % SLIDE_ITEMS.length)}
                  className="p-3 rounded-full border border-gray-200 hover:border-panda text-panda transition-all"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <span className="font-bold text-gray-400">
                  <span className="text-panda">{activeSlide + 1}</span> / {SLIDE_ITEMS.length}
                </span>
                <button 
                  onClick={() => setActiveSlide((prev) => (prev + 1) % SLIDE_ITEMS.length)}
                  className="p-3 rounded-full border border-gray-200 hover:border-panda text-panda transition-all"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="md:w-1/2 h-80 md:h-[500px]">
              <img 
                src={SLIDE_ITEMS[activeSlide].image} 
                alt={SLIDE_ITEMS[activeSlide].title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our values</h2>
          </div>
          
          <div className="flex flex-col md:flex-row bg-gray-50 rounded-3xl overflow-hidden">
            <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase tracking-tight">
                {VALUES[activeValue].title}
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {VALUES[activeValue].text}
              </p>
              
              <div className="mt-12 flex flex-wrap gap-2">
                {VALUES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveValue(i)}
                    className={`h-3 rounded-full transition-all ${activeValue === i ? 'w-10 bg-panda' : 'w-3 bg-gray-300'}`}
                  />
                ))}
              </div>
            </div>
            <div className="md:w-1/2 p-8 md:p-16 flex justify-center items-center bg-gray-100">
               <img 
                src={VALUES[activeValue].image} 
                alt={VALUES[activeValue].title}
                className="max-w-[300px] h-auto animate-fade-in"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">Join the panda team!</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Hungry for growth? There’s a seat at our table! We’re looking for the best in tech, marketing, sales, logistics, account management and more. Explore career opportunities at foodpanda now.
              </p>
              <Link to="/careers" className="inline-block bg-panda text-white px-10 py-4 rounded-md font-bold hover:bg-opacity-90 transition-all uppercase tracking-wide text-sm">
                view jobs
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://www.foodpanda.com/wp-content/uploads/2025/07/fp-home-3.webp" 
                alt="panda team" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
