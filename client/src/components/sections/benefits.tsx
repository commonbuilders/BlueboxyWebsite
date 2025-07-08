import { CheckCircle, Heart } from "lucide-react";

export default function Benefits() {
  const yourBenefits = [
    "Less Stress not having to worry about showing up for her",
    "Zero anxiety about forgetting important things",
    "Mental space to actually enjoy time for yourself or together",
    "Confidence knowing you're showing up right"
  ];

  const herBenefits = [
    "A partner who remembers the details",
    "Consistent thoughtfulness",
    "Feeling prioritized and seen",
    "The man she fell in love with"
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 fade-in visible">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-stone-100 mb-4 font-geist">
          Because love shouldn't be another to-do.
        </h2>
        
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-stone-950/50 backdrop-blur-sm p-8 rounded-3xl border border-stone-800 hover:border-stone-700 transition-all">
          <h3 className="text-2xl font-bold text-blue-400 mb-6 font-geist">What you get back:</h3>
          <ul className="space-y-4">
            {yourBenefits.map((benefit, index) => (
              <li key={index} className="flex items-start space-x-3">
                <CheckCircle className="text-emerald-400 mt-1 flex-shrink-0" size={20} />
                <span className="text-stone-200 font-geist">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-stone-950/50 backdrop-blur-sm p-8 rounded-3xl border border-stone-800 hover:border-stone-700 transition-all">
          <h3 className="text-2xl font-bold text-pink-400 mb-6 font-geist">What she gets:</h3>
          <ul className="space-y-4">
            {herBenefits.map((benefit, index) => (
              <li key={index} className="flex items-start space-x-3">
                <Heart className="text-pink-400 mt-1 flex-shrink-0" size={20} fill="currentColor" />
                <span className="text-stone-200 font-geist">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="text-center mt-16">
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="w-full h-full rounded-full border-2 border-blue-400/30 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-blue-500/10 to-purple-600/10 backdrop-blur-sm flex items-center justify-center">
            <svg width="80" height="80" viewBox="0 0 120 120" className="text-blue-400">
              {/* Character Head */}
              <circle cx="60" cy="45" r="25" fill="currentColor" fillOpacity="0.8"/>
              
              {/* Character Body */}
              <rect x="45" y="65" width="30" height="35" rx="15" fill="currentColor" fillOpacity="0.7"/>
              
              {/* Character Arms */}
              <circle cx="35" cy="75" r="8" fill="currentColor" fillOpacity="0.6"/>
              <circle cx="85" cy="75" r="8" fill="currentColor" fillOpacity="0.6"/>
              
              {/* Character Eyes */}
              <circle cx="53" cy="40" r="3" fill="white"/>
              <circle cx="67" cy="40" r="3" fill="white"/>
              
              {/* Character Smile */}
              <path d="M 50 50 Q 60 55 70 50" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
              
              {/* Heart Symbol */}
              <path d="M 60 20 C 55 15, 45 15, 45 25 C 45 35, 60 50, 60 50 C 60 50, 75 35, 75 25 C 75 15, 65 15, 60 20 Z" fill="pink" opacity="0.8"/>
            </svg>
          </div>
        </div>
        <p className="text-lg text-stone-300 max-w-xl mx-auto font-geist">
          Your AI wingman is always ready to help you show up as the partner she deserves
        </p>
      </div>
    </section>
  );
}
