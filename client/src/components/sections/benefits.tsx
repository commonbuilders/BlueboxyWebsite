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
        <p className="text-lg text-stone-300 max-w-2xl mx-auto font-geist">
          Free yourself from the mental load and give her the consistency she deserves
        </p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-stone-950/50 backdrop-blur-sm p-8 rounded-3xl border border-stone-800 hover:border-stone-700 transition-all">
          <h3 className="text-2xl font-bold text-orange-400 mb-6 font-geist">What you get back:</h3>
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
        <div className="relative inline-block">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
            alt="Happy couple together" 
            className="rounded-3xl shadow-2xl mx-auto max-w-3xl w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-3xl"></div>
        </div>
      </div>
    </section>
  );
}
