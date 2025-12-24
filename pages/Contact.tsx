
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message. We will get back to you soon!');
  };

  return (
    <div className="animate-fade-in bg-white">
      {/* Hero Section */}
      <section 
        className="relative h-[300px] md:h-[400px] bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://www.foodpanda.com/wp-content/uploads/2025/07/fp-contact.webp')" }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <h1 className="text-white text-5xl md:text-6xl font-extrabold leading-tight">
            Contact us
          </h1>
        </div>
      </section>

      {/* Main Content with Form and Mascot */}
      <section className="py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Form Side */}
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <div className="bg-[#F5F5F6] p-8 md:p-12 rounded-3xl">
                <h3 className="text-2xl font-bold mb-8 text-gray-900">Contact form</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label className="text-sm font-bold text-gray-700 mb-2">Name <span className="text-panda">*</span></label>
                      <input 
                        type="text" 
                        required
                        placeholder="First"
                        className="px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:border-panda bg-white text-gray-800"
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      />
                    </div>
                    <div className="flex flex-col justify-end">
                      <input 
                        type="text" 
                        required
                        placeholder="Last"
                        className="px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:border-panda bg-white text-gray-800"
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div className="flex flex-col">
                    <label className="text-sm font-bold text-gray-700 mb-2">Email <span className="text-panda">*</span></label>
                    <input 
                      type="email" 
                      required
                      className="px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:border-panda bg-white text-gray-800"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm font-bold text-gray-700 mb-2">Your message <span className="text-panda">*</span></label>
                    <textarea 
                      required
                      rows={6}
                      className="px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:border-panda bg-white text-gray-800"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="bg-panda text-white px-10 py-4 rounded-md font-bold uppercase tracking-wide hover:bg-opacity-90 transition-all w-full sm:w-auto"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>

            {/* Mascot Side */}
            <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center">
              <img 
                src="https://www.foodpanda.com/wp-content/uploads/2025/07/pau-pau.webp" 
                alt="Pau-Pau foodpanda mascot" 
                className="max-w-full h-auto rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Help Centre Banner */}
      <section className="py-20 bg-[#F5F5F6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl text-gray-800 leading-relaxed max-w-2xl mx-auto font-medium">
            Got a question about your order? <br />
            Need help with some of your app features? <br />
            Contact <strong className="font-extrabold text-panda">Help Centre</strong> via <strong className="font-extrabold text-panda">app</strong> menu.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
