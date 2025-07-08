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
          <h2 className="font-bold text-foreground text-center mb-12 text-[40px]">Turn good intentions into consistent actions.</h2>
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
            <div className="relative w-40 h-40 mx-auto">
              <div className="w-full h-full rounded-full border-3 border-blue-400/40 shadow-xl shadow-blue-500/20 bg-gradient-to-br from-blue-500/15 to-purple-600/15 backdrop-blur-sm flex items-center justify-center">
                <svg width="100" height="100" viewBox="0 0 120 120" className="text-blue-400">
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
                  
                  {/* Phone in hand */}
                  <rect x="82" y="70" width="12" height="18" rx="3" fill="white" opacity="0.9"/>
                  <rect x="84" y="72" width="8" height="12" rx="1" fill="blue" opacity="0.8"/>
                  
                  {/* Checkmark above */}
                  <path d="M 55 20 L 60 25 L 70 15" stroke="green" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
              Your AI relationship assistant working 24/7 to help you show up consistently
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
