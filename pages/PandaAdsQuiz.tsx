
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

type QuizStep = 'landing' | 'question' | 'details' | 'result';

const QUESTIONS = [
  {
    id: 1,
    title: "Choose your ingredients",
    description: "You're crafting a culinary masterpiece. What's your star ingredient?",
    image: "https://pandaads.foodpanda.com/wp-content/uploads/2024/11/rocket-800-min.png", // Using existing high quality asset
    options: [
      { id: 'A', text: "Pre-cut veggies, ready to sizzle." },
      { id: 'B', text: "Exotic spices from around the globe." },
      { id: 'C', text: "A rainbow of fresh produce." },
      { id: 'D', text: "Meticulously measured ingredients." }
    ]
  },
  {
    id: 2,
    title: "What's your cooking style?",
    description: "You've got your ingredients. How do you cook up your culinary creation?",
    options: [
      { id: 'A', text: "Quick stir-fry for fast results." },
      { id: 'B', text: "Fusion experiment mixing various cuisines." },
      { id: 'C', text: "Craft an elaborate, visually stunning dish." },
      { id: 'D', text: "Follow a precise recipe with exact measurements." }
    ]
  },
  {
    id: 3,
    title: "Presentation is everything",
    description: "Your dish is almost ready. How do you plate it?",
    options: [
      { id: 'A', text: "Simple yet effective, ready to devour." },
      { id: 'B', text: "With a surprising twist that'll wow." },
      { id: 'C', text: "Vibrant garnishes and artistic flair." },
      { id: 'D', text: "Perfectly balanced and neatly arranged." }
    ]
  },
  {
    id: 4,
    title: "Time to taste test",
    description: "Your dish is served. How do you gauge its success?",
    options: [
      { id: 'A', text: "See if your friends devour your dish in a flash." },
      { id: 'B', text: "Watch for reactions of delight and surprise." },
      { id: 'C', text: "Listen for rave reviews on creativity and presentation." },
      { id: 'D', text: "Conduct a detailed survey on taste and presentation." }
    ]
  },
  {
    id: 5,
    title: "Ready to dig in?",
    description: "Time to share your culinary creation with the world! What's your game plan?",
    options: [
      { id: 'A', text: "Launch a quick and impactful social media blitz." },
      { id: 'B', text: "Collaborate with influencers who like to try unique food." },
      { id: 'C', text: "Roll out a multi-channel campaign with eye-catching visuals." },
      { id: 'D', text: "Deploy targeted ads with precise audience segmentation." }
    ]
  }
];

const PandaAdsQuiz: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<QuizStep>('landing');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [userDetails, setUserDetails] = useState({ name: '', email: '', title: '', company: '' });

  const progress = ((questionIdx + 1) / QUESTIONS.length) * 100;

  const handleOptionSelect = (optionId: string) => {
    const newAnswers = [...answers, optionId];
    setAnswers(newAnswers);
    if (questionIdx < QUESTIONS.length - 1) {
      setQuestionIdx(questionIdx + 1);
    } else {
      setCurrentStep('details');
    }
  };

  const getResult = () => {
    const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    answers.forEach(a => counts[a]++);
    const winner = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
    
    const results = {
      A: { name: "The Fast Feaster", bio: "You prioritize speed and impact. Your campaigns are punchy, direct, and deliver instant gratification." },
      B: { name: "The Flavor Explorer", bio: "You love experimentation. Your marketing mix is unconventional and always includes a surprising twist." },
      C: { name: "The Visual Chef", bio: "Presentation is key for you. Every campaign is an artistic masterpiece that grabs attention immediately." },
      D: { name: "The Precise Plater", bio: "Data is your best friend. Every move is calculated, measured, and perfectly executed for ROI." }
    };
    return results[winner as keyof typeof results];
  };

  const result = getResult();

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-pink-200">
      {/* Header (Simplified internal header) */}
      <div className="flex justify-between items-start p-6 max-w-2xl mx-auto">
        <img src="https://pandaads.foodpanda.com/wp-content/uploads/2024/08/panda-box.webp" alt="box" className="h-10" />
        <img src="https://pandaads.foodpanda.com/wp-content/uploads/2024/08/panda-ads-pink.webp" alt="logo" className="h-6" />
      </div>

      <div className="max-w-2xl mx-auto pb-20 px-6">
        {currentStep === 'landing' && (
          <div className="animate-fade-in text-center space-y-12 pt-10">
            <div className="relative">
              <img src="https://panda-ads-quiz.deliveryhero.net/wp-content/uploads/2024/07/pau-pau-logo.webp" alt="Pau Pau" className="mx-auto w-4/5" />
            </div>
            <div className="bg-panda p-10 rounded-[3rem] text-white shadow-2xl relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-bottom-[20px] border-bottom-panda"></div>
              <p className="text-lg leading-relaxed mb-10 font-medium">
                Think of the kitchen as the marketing world: ingredients are your creative ideas, spices are your channel mix, and the final dish is your successful campaign.
                <br /><br />
                Uncover your unique Pau-Pau marketer personality through a culinary adventure!
              </p>
              <button 
                onClick={() => setCurrentStep('question')}
                className="bg-white text-panda px-12 py-5 rounded-full font-black uppercase tracking-[0.15em] text-xl shadow-xl hover:scale-105 transition-all"
              >
                Let's get cookin'!
              </button>
            </div>
          </div>
        )}

        {currentStep === 'question' && (
          <div className="animate-fade-in space-y-10">
            {/* Progress Bar */}
            <div className="relative h-4 bg-gray-100 rounded-full overflow-visible">
              <div 
                className="absolute top-0 left-0 h-full bg-panda rounded-full transition-all duration-500" 
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-[-40px] top-[-25px] w-[80px]">
                   <img src="https://panda-ads-quiz.deliveryhero.net/wp-content/uploads/2024/07/panda-progress-bar.webp" alt="panda" />
                </div>
              </div>
            </div>

            <div className="pt-10">
              <h2 className="text-5xl font-black text-panda uppercase italic leading-none mb-6">
                {questionIdx + 1}. {QUESTIONS[questionIdx].title}
              </h2>
              <div className="text-gray-900 text-xl font-bold mb-10">
                <span className="font-normal opacity-70 block mb-1">You're crafting a culinary masterpiece.</span>
                {QUESTIONS[questionIdx].description}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {QUESTIONS[questionIdx].options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleOptionSelect(opt.id)}
                    className="flex items-center text-left p-6 bg-white border-2 border-transparent rounded-2xl shadow-lg hover:border-panda transition-all group active:scale-95"
                  >
                    <span className="text-6xl font-black text-panda mr-6 leading-none italic group-hover:scale-110 transition-transform">
                      {opt.id}
                    </span>
                    <span className="text-gray-700 font-bold leading-snug">{opt.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentStep === 'details' && (
          <div className="animate-fade-in space-y-10 pt-10">
            <div className="bg-panda p-12 rounded-[3rem] text-white shadow-2xl">
              <div className="text-center mb-12">
                <img src="https://panda-ads-quiz.deliveryhero.net/wp-content/uploads/2024/08/Lock-Up-1.webp" alt="Lockup" className="mx-auto h-24 mb-6" />
                <h1 className="text-4xl font-black uppercase italic mb-4">Get ready to be served!</h1>
                <h3 className="text-xl font-medium opacity-90">Fill in your information to get your result</h3>
              </div>
              
              <form onSubmit={(e) => { e.preventDefault(); setCurrentStep('result'); }} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest">Name *</label>
                  <input required type="text" className="w-full bg-transparent border-2 border-white/50 rounded-xl p-4 focus:border-white outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest">Work Email *</label>
                  <input required type="email" className="w-full bg-transparent border-2 border-white/50 rounded-xl p-4 focus:border-white outline-none transition-all" />
                </div>
                <div className="flex items-start gap-4 pt-4">
                  <input required type="checkbox" className="mt-1 w-5 h-5 accent-white" id="agree" />
                  <label htmlFor="agree" className="text-sm opacity-80 leading-relaxed">
                    I acknowledge and agree to the Privacy Statement and agree to receive marketing materials and industry updates from panda ads.*
                  </label>
                </div>
                <button type="submit" className="w-full bg-white text-panda py-5 rounded-full font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-all text-xl mt-8">
                  Get my results!
                </button>
              </form>
            </div>
          </div>
        )}

        {currentStep === 'result' && (
          <div className="animate-fade-in pt-10">
             <div className="bg-panda rounded-[3rem] overflow-hidden text-white shadow-2xl text-center pb-12">
                <div className="p-12 bg-white/10 mb-8">
                  <span className="text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Your Marketer Personality is:</span>
                  <h1 className="text-5xl md:text-7xl font-black uppercase italic leading-none">{result.name}</h1>
                </div>
                
                <div className="px-12 space-y-8">
                  <p className="text-xl leading-relaxed font-bold">
                    {result.bio}
                  </p>

                  <div className="bg-white/20 p-8 rounded-3xl border border-white/30">
                     <p className="text-lg italic font-medium">
                       "You have a natural flair for {result.name === 'The Fast Feaster' ? 'speed' : result.name === 'The Flavor Explorer' ? 'innovation' : result.name === 'The Visual Chef' ? 'aesthetics' : 'accuracy'}."
                     </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-6">
                     <button onClick={() => { setCurrentStep('landing'); setQuestionIdx(0); setAnswers([]); }} className="flex-1 bg-white text-panda py-4 rounded-full font-black uppercase tracking-widest shadow-lg">
                       Retake Quiz
                     </button>
                     <Link to="/panda-ads" className="flex-1 bg-gray-900 text-white py-4 rounded-full font-black uppercase tracking-widest shadow-lg">
                       Back to Home
                     </Link>
                  </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PandaAdsQuiz;
