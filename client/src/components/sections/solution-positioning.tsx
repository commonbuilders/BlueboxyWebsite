import { X, Check } from "lucide-react";

export default function SolutionPositioning() {
  const oldWayItems = [
    "Sticky notes everywhere",
    "Random phone reminders",
    "Forgetting anyway",
    "Last-minute scrambling",
    "Constant anxiety"
  ];

  const blueBoxyWayItems = [
    "Everything in one place",
    "Smart, timely nudges",
    "Personalized suggestions",
    "One-tap execution",
    "Mental freedom"
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 fade-in visible">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-stone-100 mb-4 font-geist">
          From 'he never' to 'he always!'
        </h2>
        <p className="text-lg text-stone-300 max-w-2xl mx-auto font-geist">
          Transform how you show up in your relationship
        </p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-stone-950/50 backdrop-blur-sm p-8 rounded-3xl border border-red-900/50 hover:border-red-800/50 transition-all">
          <h3 className="text-2xl font-bold text-red-400 mb-6 font-geist">The old way:</h3>
          <ul className="space-y-4">
            {oldWayItems.map((item, index) => (
              <li key={index} className="flex items-center space-x-3">
                <X className="text-red-400" size={20} />
                <span className="text-stone-200 font-geist">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-gradient-to-br from-orange-900/30 to-orange-800/20 backdrop-blur-sm p-8 rounded-3xl border border-orange-400/50 hover:border-orange-300/50 transition-all">
          <h3 className="text-2xl font-bold text-orange-400 mb-6 font-geist">The BlueBoxy way:</h3>
          <ul className="space-y-4">
            {blueBoxyWayItems.map((item, index) => (
              <li key={index} className="flex items-center space-x-3">
                <Check className="text-emerald-400" size={20} />
                <span className="text-stone-100 font-geist">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="text-center mt-16">
        <div className="bg-stone-950/50 backdrop-blur-sm inline-block px-8 py-6 rounded-3xl border border-stone-700">
          <p className="text-2xl font-semibold text-orange-400 font-geist">
            We handle the mental load, so you can protect your peace and relationship.
          </p>
        </div>
      </div>
    </section>
  );
}
