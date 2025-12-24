import React, { useState } from 'react';

const PandaAdsMediaKit: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    industry: '',
    objectives: [] as string[],
    markets: [] as string[],
    name: '',
    title: '',
    company: '',
    email: '',
    agreed: false
  });

  const industries = ["Banking & Finance", "Beauty", "Consumer electronics", "CPG / FMCG", "Entertainment", "Fashion", "Telco", "Travel", "Others"];
  const markets = ["APAC", "Bangladesh", "Cambodia", "Hong Kong", "Laos", "Malaysia", "Myanmar", "Pakistan", "Philippines", "Singapore", "Taiwan", "Thailand"];
  const objectives = ["Awareness", "In-app consideration", "Off-app consideration", "Purchase"];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Request submitted! Your custom media kit will be sent to your inbox.');
  };

  return (
    <div className="animate-fade-in bg-white min-h-screen">
      {/* Hero Header */}
      <section className="relative h-[400px] md:h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
            src="https://mediakit-pandaads.foodpanda.com/wp-content/uploads/2024/09/backgrd-pink-gradient.jpg" 
            className="w-full h-full object-cover" 
            alt="Gradient"
          />
        </div>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-white">
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Get your custom<br />panda ads media kit
            </h1>
            <p className="text-xl font-bold opacity-90 mb-10">
              Share your next campaign with us and receive a tailored media kit straight to your inbox – easy peasy!
            </p>
            {step === 1 && (
              <a href="#form" className="bg-white text-panda px-10 py-4 rounded-full font-bold uppercase tracking-widest shadow-xl hover:scale-105 transition-all inline-block">
                Get started
              </a>
            )}
          </div>
          <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
            <img src="https://mediakit-pandaads.foodpanda.com/wp-content/uploads/2024/09/rocket-800-min.png" alt="Rocket" className="w-4/5 h-auto animate-bounce-slow" />
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="form" className="py-24 bg-white">
        <div className="max-w-[1000px] mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-20 items-start">
            <div className="md:w-1/3">
              <h2 className="text-4xl font-black text-panda leading-tight uppercase italic">
                {step === 1 ? <>Tell us a little<br />about your<br />campaign!</> : <>...and now<br />a bit about<br />you!</>}
              </h2>
            </div>
            
            <div className="md:w-2/3 w-full bg-gray-50 p-10 md:p-16 rounded-[3rem] shadow-xl border border-gray-100">
              {step === 1 ? (
                <form onSubmit={handleNext} className="space-y-8">
                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Industry *</label>
                    <select 
                      required 
                      className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-panda outline-none bg-white text-lg"
                      value={formData.industry}
                      onChange={e => setFormData({...formData, industry: e.target.value})}
                    >
                      <option value="">Select industry</option>
                      {industries.map(i => <option key={i} value={i}>{i}</option>)}
                    </select>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Campaign objective(s) *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {objectives.map(o => (
                        <label key={o} className="flex items-center p-4 bg-white rounded-xl border border-gray-100 cursor-pointer hover:border-panda transition-all">
                          <input 
                            type="checkbox" 
                            className="w-5 h-5 text-panda focus:ring-panda border-gray-300 rounded" 
                            checked={formData.objectives.includes(o)}
                            onChange={(e) => {
                              const newObjs = e.target.checked 
                                ? [...formData.objectives, o]
                                : formData.objectives.filter(x => x !== o);
                              setFormData({...formData, objectives: newObjs});
                            }}
                          />
                          <span className="ml-3 text-gray-700 font-bold">{o}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Market(s) *</label>
                    <select 
                      multiple
                      required 
                      className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-panda outline-none bg-white text-lg min-h-[200px]"
                      value={formData.markets}
                      onChange={e => {
                        // Fix TypeScript inference issue: cast elements of selectedOptions to HTMLOptionElement to access 'value' property
                        const options = Array.from(e.target.selectedOptions, option => (option as HTMLOptionElement).value);
                        setFormData({...formData, markets: options});
                      }}
                    >
                      {markets.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>

                  <button type="submit" className="w-full bg-panda text-white py-5 rounded-full font-black uppercase tracking-[0.2em] shadow-lg hover:bg-opacity-90 transition-all">
                    Next
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Name *</label>
                      <input type="text" required placeholder="Full Name" className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-panda outline-none bg-white" 
                        value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div className="space-y-4">
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Title</label>
                      <input type="text" placeholder="Job Title" className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-panda outline-none bg-white" 
                        value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Company</label>
                    <input type="text" placeholder="Company Name" className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-panda outline-none bg-white" 
                      value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Work email *</label>
                    <input type="email" required placeholder="email@company.com" className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-panda outline-none bg-white" 
                      value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>

                  <div className="flex items-start gap-4">
                    <input type="checkbox" required className="mt-1 w-5 h-5 text-panda focus:ring-panda border-gray-300 rounded" 
                      checked={formData.agreed} onChange={e => setFormData({...formData, agreed: e.target.checked})} />
                    <label className="text-sm text-gray-600 font-semibold leading-relaxed">
                      I acknowledge and agree to the Privacy Statement and agree to receive marketing materials and industry updates from panda ads. I understand that I can unsubscribe at any time.*
                    </label>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-6">
                    <button type="button" onClick={() => setStep(1)} className="sm:w-1/3 bg-gray-200 text-gray-700 py-5 rounded-full font-black uppercase tracking-widest hover:bg-gray-300 transition-all">
                      Back
                    </button>
                    <button type="submit" className="sm:w-2/3 bg-panda text-white py-5 rounded-full font-black uppercase tracking-[0.2em] shadow-lg hover:bg-opacity-90 transition-all">
                      Get my media kit!
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(-5%); }
          50% { transform: translateY(5%); }
        }
      `}</style>
    </div>
  );
};

export default PandaAdsMediaKit;