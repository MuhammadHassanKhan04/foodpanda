
import React from 'react';
import { Link } from 'react-router-dom';
import NewsSlider from '../components/NewsSlider';
import { Apple, PlayCircle, Smartphone } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[750px] overflow-hidden bg-gray-900">
        <video 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://www.foodpanda.com/wp-content/uploads/2025/04/fp-home-video-poster.webp"
        >
          <source src="https://player.vimeo.com/progressive_redirect/playback/887673049/rendition/720p/file.mp4?loc=external&signature=01e93bdd482c18d9e437c0cfc867ddf242690ae4e9819149a92bd5c8046f8e7e" type="video/mp4" />
        </video>
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-tight">
              food<br />and groceries<br /><span className="text-panda">in a tap</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Intro Text */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold leading-relaxed text-gray-800">
              We’re here to help you live life the panda way. Spend more time doing what you love – we’ll take care of tasty meals, fresh groceries and new flavours.
            </h2>
          </div>
        </div>
      </section>

      {/* Meet Next Gen */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://www.foodpanda.com/wp-content/uploads/2025/07/fp-home.webp" 
                alt="Next generation" 
                className="w-full h-auto"
              />
            </div>
            <div className="lg:pl-12">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">Meet the next generation of delivery!</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                What makes quick commerce quick? We stand for swift personalised delivery solutions for our customers, partners and employees. Learn how we empower authentic lifestyles and drive innovation across the globe.
              </p>
              <Link to="/about" className="inline-block bg-panda text-white px-10 py-4 rounded-md font-bold hover:bg-opacity-90 transition-all">
                About
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">Taste the convenience.</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Try us out! Delicious food and speedy groceries are at your fingertips. Go ahead, download foodpanda now.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#" className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all border border-gray-700">
                  <Apple className="h-6 w-6" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-semibold">Download on the</p>
                    <p className="text-lg font-bold leading-none">App Store</p>
                  </div>
                </a>
                <a href="#" className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all border border-gray-700">
                  <PlayCircle className="h-6 w-6" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-semibold">Get it on</p>
                    <p className="text-lg font-bold leading-none">Google Play</p>
                  </div>
                </a>
                <a href="#" className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all border border-gray-700">
                  <Smartphone className="h-6 w-6" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-semibold">Explore it on</p>
                    <p className="text-lg font-bold leading-none">AppGallery</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://www.foodpanda.com/wp-content/uploads/2025/07/foodpanda-home-2.webp" 
                alt="App Interface" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Join us */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://www.foodpanda.com/wp-content/uploads/2025/07/fp-home-3.webp" 
                alt="Career" 
                className="w-full h-auto"
              />
            </div>
            <div className="lg:pl-12">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">Find the job you'd love</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Hungry to make a difference? There’s a seat at our table!<br /><br />
                Find out how we connect tech, passions, projects and people – explore international career opportunities at foodpanda.
              </p>
              <Link to="/careers" className="inline-block bg-panda text-white px-10 py-4 rounded-md font-bold hover:bg-opacity-90 transition-all">
                Join us!
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsroom */}
      <section className="py-24 bg-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Have you heard?</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              The industry is changing fast! Stay up to date with foodpanda press. Catch up on the latest news, updates and reports here.
            </p>
          </div>
          <NewsSlider />
        </div>
      </section>

      {/* Corporate */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-12">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">Feed your team.</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Treat your talented team to their favourite meals. Let them pick! Explore flexible corporate food delivery options and tasty employee perks.
              </p>
              <Link to="/partners" className="inline-block bg-panda text-white px-10 py-4 rounded-md font-bold hover:bg-opacity-90 transition-all uppercase text-sm tracking-wide">
                Explore
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://www.foodpanda.com/wp-content/uploads/2025/07/foodpanda-home-4.webp" 
                alt="Corporate delivery" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
