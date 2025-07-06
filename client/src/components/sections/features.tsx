import { Settings, Clock, MessageSquare, Calendar, Bell } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Settings,
      title: "Set It and Forget It",
      description: "Input her info once. BlueBoxy remembers her coffee order, favorite flowers, stress triggers, and love language forever."
    },
    {
      icon: Clock,
      title: "Perfect Timing",
      description: "No more \"when should I text?\" or \"is now a good time?\" BlueBoxy knows when she needs support based on her patterns."
    },
    {
      icon: MessageSquare,
      title: "Zero-Effort Messages",
      description: "Pre-written, personality-matched messages you can send with one tap. No more having to think deeply about it."
    },
    {
      icon: Calendar,
      title: "Done-For-You Date Planning",
      description: "\"Find something to do\" becomes \"Here are 3 places she'll love, available tonight, click to book.\""
    },
    {
      icon: Bell,
      title: "Proactive Reminders",
      description: "Not just \"anniversary tomorrow\" but \"Book that Italian place she loves for your anniversary next week.\""
    }
  ];

  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 fade-in visible">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-stone-100 mb-4 font-geist">
          Everything automated so you can be 'You'
        </h2>
        <p className="text-lg text-stone-300 max-w-2xl mx-auto font-geist">
          Stop overthinking relationship management. Let AI handle the details while you focus on loving her.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="bg-stone-950/50 backdrop-blur-sm p-8 rounded-3xl border border-stone-800 hover:border-stone-700 transition-all group hover:scale-105">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-orange-900/30 border border-orange-800">
              <feature.icon className="text-orange-400 group-hover:text-orange-300 transition-colors" size={24} />
            </div>
            <h3 className="text-xl font-bold text-stone-100 mb-4 font-geist">{feature.title}</h3>
            <p className="text-stone-300 leading-relaxed font-geist">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
