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
    <section className="py-20 bg-muted dark:bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Your relationship command center (so your brain can actually relax)
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-card dark:bg-card p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-red-600 mb-6">The old way:</h3>
              <ul className="space-y-4">
                {oldWayItems.map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <X className="text-red-500" size={20} />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-primary text-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-6">The BlueBoxy way:</h3>
              <ul className="space-y-4">
                {blueBoxyWayItems.map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <Check className="text-accent" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-center mt-12">
            <p className="text-2xl font-semibold text-primary bg-card dark:bg-card inline-block px-8 py-4 rounded-xl shadow-lg">
              We handle the mental logistics. All you have to do is copy and paste.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
