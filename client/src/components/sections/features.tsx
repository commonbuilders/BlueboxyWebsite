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
      title: "Perfect Timing Algorithm",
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
    <section className="py-20 bg-muted dark:bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Everything automated so you can be spontaneous
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {features.slice(0, 4).map((feature, index) => (
              <div key={index} className="bg-card dark:bg-card p-8 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <feature.icon className="text-primary mr-4" size={24} />
                  <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
            <div className="bg-card dark:bg-card p-8 rounded-xl shadow-lg lg:col-span-2">
              <div className="flex items-center mb-4">
                <Bell className="text-primary mr-4" size={24} />
                <h3 className="text-xl font-bold text-foreground">{features[4].title}</h3>
              </div>
              <p className="text-muted-foreground">{features[4].description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
