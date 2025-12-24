
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, MapPin, Briefcase, Clock, ChevronRight } from 'lucide-react';

const STATS = [
  { value: "7000+", label: "Employees" },
  { value: "400+", label: "Cities" },
  { value: "50+", label: "Nationalities" },
  { value: "20+", label: "Languages" }
];

const JOBS = [
  {
    id: 2386,
    title: "Product Manager (Pickup)",
    location: "Singapore",
    type: "Permanent",
    category: "Product Management",
    time: "Full-time",
    description: "We are looking for enthusiastic problem solvers to join us in scaling our platform, digitalising businesses in Asia..."
  },
  {
    id: 2190,
    title: "Specialist, Field Sales",
    location: "Malacca, Malaysia",
    type: "Permanent",
    category: "Sales Acquisition",
    time: "Full-time",
    description: "We are looking for a Sales Executive to be based in Malacca, who is able to convince the best restaurants in Malaysia to join foodpanda..."
  },
  {
    id: 2211,
    title: "Specialist, Field Sales",
    location: "Johor Bahru, Malaysia",
    type: "Permanent",
    category: "Sales Acquisition",
    time: "Full-time",
    description: "We are looking for a Sales Executive to be based in Johor, who is able to convince the best restaurants in Malaysia to join foodpanda..."
  }
];

const BLOG_POSTS = [
  {
    title: "pandapurpose 2023: Delivering with purpose to local communities across Asia",
    date: "Friday, 12 July 2024",
    image: "https://attraxcdnprod1-freshed3dgayb7c3.z01.azurefd.net/1481181/0f1cd41f-b5a4-4fa7-b963-a5706b26c90b/0.0.0/img/__gtrPYlMEWeZAjcoAJNhA/APAC_pandapurpose-2023-cover-image-for-Newsroom-LinkedIn_FGD-190757_%E5%B7%A5%E4%BD%9C%E5%8D%80%E5%9F%9F-1.jpg",
    tags: ["Inspiration", "APAC"]
  },
  {
    title: "Building a Better Workplace: foodpanda’s Mental Health Initiatives",
    date: "Thursday, 20 June 2024",
    image: "https://attraxcdnprod1-freshed3dgayb7c3.z01.azurefd.net/1481181/0f1cd41f-b5a4-4fa7-b963-a5706b26c90b/0.0.0/img/GAqzOLxTdUSeYAjcoAJNhA/blog+post+thumbnails.png",
    tags: ["Culture", "Mental Wellness"]
  }
];

const Careers: React.FC = () => {
  const [keyword, setKeyword] = useState('');

  return (
    <div className="animate-fade-in bg-white">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: "url('https://attraxcdnprod1-freshed3dgayb7c3.z01.azurefd.net/1481181/0f1cd41f-b5a4-4fa7-b963-a5706b26c90b/0.0.0/img/2Nn1Y5_G9EZl9Qjb1WHOsg/')" }}
        />
        <div className="absolute inset-0 bg-black/20" />
        
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight drop-shadow-lg">
            Hungry to make <br />an impact?
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold mb-10 opacity-90">There’s always room at our table.</h2>
          
          <div className="max-w-2xl bg-white p-2 rounded-xl shadow-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-grow flex items-center px-4">
              <Search className="text-gray-400 mr-3 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Start your job search here"
                className="w-full py-3 text-gray-800 focus:outline-none text-lg"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <button className="bg-panda text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all uppercase tracking-wide">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 bg-white">
        <div className="max-w-[800px] mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 italic">
            "To be the most loved everyday food and groceries destination"
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            ...that’s our mission at foodpanda. Whether it’s by delivering food on our signature pink bikes, providing insights into the newest food trends, or showcasing local favorite restaurants, we’re on a mission to redefine how food, people, culture and tech are connected.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our parent company, Delivery Hero, is a global leader in the food delivery industry processing over 3 million orders every day and operating in 40+ markets in the world.
          </p>
        </div>
      </section>

      {/* Diversity & Inclusion Sections */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {/* Section 1 */}
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-extrabold mb-6 text-gray-900">We love what we do</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                foodpanda is the largest food and grocery delivery platform in Asia, outside of China. Operating in more than 400 cities across 11 markets, we continue to expand and grow in our core food delivery business, as well as in new verticals like grocery deliveries.
              </p>
              <div className="relative inline-block">
                <img 
                  src="https://attraxcdnprod1-freshed3dgayb7c3.z01.azurefd.net/1481181/0f1cd41f-b5a4-4fa7-b963-a5706b26c90b/0.0.0/Blob/images/pau-pau/pau-pau-button.png" 
                  alt="Pau Pau" 
                  className="absolute -left-12 -top-12 h-24 w-auto z-10 pointer-events-none"
                />
                <Link to="/about" className="bg-panda text-white px-12 py-4 rounded-full font-bold relative z-0 hover:bg-opacity-90 transition-all shadow-lg uppercase tracking-widest text-sm inline-block">
                  Find Out More
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img 
                src="https://attraxcdnprod1-freshed3dgayb7c3.z01.azurefd.net/1481181/0f1cd41f-b5a4-4fa7-b963-a5706b26c90b/0.0.0/img/0bc488e5-8713-4a1f-9d0f-08dc1849ff6f" 
                alt="foodpanda team" 
                className="rounded-[40px] shadow-2xl w-full"
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-extrabold mb-6 text-gray-900">You can be yourself at foodpanda</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                With over 50 nationalities and 20 languages spoken across our markets, we pride ourselves on our focus on diversity and inclusion. We are able to exchange and bring to the table the best practices from each corner of the world.
              </p>
              <Link to="/about" className="bg-panda text-white px-12 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg uppercase tracking-widest text-sm inline-block">
                Find Out More
              </Link>
            </div>
            <div className="lg:w-1/2">
              <img 
                src="https://attraxcdnprod1-freshed3dgayb7c3.z01.azurefd.net/1481181/0f1cd41f-b5a4-4fa7-b963-a5706b26c90b/0.0.0/img/5ad05d5a-d3c2-4d60-e1e9-08dbd6375a5b" 
                alt="Diverse team" 
                className="rounded-[40px] shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-20">A diverse and high-performing team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="text-6xl font-extrabold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-xl font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-12">Some roles you might be interested in</h2>
          <div className="space-y-6">
            {JOBS.map((job) => (
              <div key={job.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 group hover:shadow-xl transition-all duration-300">
                <div className="flex-grow max-w-3xl">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-panda transition-colors">{job.title}</h3>
                  <div className="flex flex-wrap gap-6 text-gray-500 text-sm font-semibold mb-6">
                    <span className="flex items-center"><MapPin className="h-4 w-4 mr-2 text-panda" /> {job.location}</span>
                    <span className="flex items-center"><Briefcase className="h-4 w-4 mr-2 text-panda" /> {job.type}</span>
                    <span className="flex items-center"><Clock className="h-4 w-4 mr-2 text-panda" /> {job.time}</span>
                  </div>
                  <p className="text-gray-600 line-clamp-2 leading-relaxed">{job.description}</p>
                </div>
                <button className="bg-white border-2 border-panda text-panda px-8 py-3 rounded-full font-bold hover:bg-panda hover:text-white transition-all whitespace-nowrap uppercase tracking-widest text-xs">
                  Read more
                </button>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button className="text-panda font-extrabold text-lg flex items-center mx-auto hover:underline">
              View all roles <ChevronRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-12">Read more about foodpanda</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {BLOG_POSTS.map((post, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="aspect-[16/9] rounded-[32px] overflow-hidden mb-8 shadow-lg">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex gap-3 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="text-panda font-bold text-xs uppercase tracking-widest">{tag}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-panda transition-colors">{post.title}</h3>
                <p className="text-gray-400 text-sm font-semibold">{post.date}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/newsroom" className="bg-panda text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-opacity-90 transition-all inline-block">
              View all stories
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
