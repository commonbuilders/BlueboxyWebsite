export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Brain dump once",
      description: "Answer approximately 15 simple questions about her and we take it from there. Takes less than 5 minutes. Do it once, never think about it again."
    },
    {
      number: 2,
      title: "Let BlueBoxy do the heavy lifting",
      description: "We track important dates, monitor stress patterns, suggest perfect timing, and generate thoughtful ideas — all automatically."
    },
    {
      number: 3,
      title: "Execute with zero effort",
      description: "Get a notification → Copy the message or book the activity → Done. No planning, no overthinking, just action."
    }
  ];

  return (
    <section className="py-20 bg-background dark:bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Offload the overthinking in 3 simple steps
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <img 
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Man using smartphone apps" 
              className="rounded-2xl shadow-xl mx-auto max-w-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
