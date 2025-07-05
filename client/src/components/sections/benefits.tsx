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
    <section className="py-20 bg-background dark:bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Reclaim your mental energy (and your relationship)
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-primary mb-6">What you get back:</h3>
              <ul className="space-y-4">
                {yourBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-accent mt-1 flex-shrink-0" size={20} />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-pink-50 dark:bg-pink-900/20 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-pink-600 dark:text-pink-400 mb-6">What she gets:</h3>
              <ul className="space-y-4">
                {herBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Heart className="text-pink-500 dark:text-pink-400 mt-1 flex-shrink-0" size={20} fill="currentColor" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-center mt-12">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Happy couple together" 
              className="rounded-2xl shadow-xl mx-auto max-w-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
