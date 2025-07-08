export default function ProblemAgitation() {
  const problems = [
    "You never plan anything special anymore",
    "I always have to remind you about important dates",
    "You don't notice when I'm stressed",
    "I wish you'd be more thoughtful"
  ];

  return (
    <section className="py-20 bg-card dark:bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-12">Sound familiar?</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {problems.map((problem, index) => (
              <div key={index} className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border-l-4 border-red-400">
                <p className="text-lg text-red-700 dark:text-red-400 font-medium">"{problem}"</p>
              </div>
            ))}
          </div>
          <div className="max-w-3xl mx-auto space-y-6 text-lg text-muted-foreground">
            <p>You love her. You want to show it.</p>
            <p>But here's what happens: 
            You're juggling between work deadlines, finances, and life responsibilities. Adding "relationship manager" to your mental load is burning you out.</p>
            <div className="animated-border gradient-border-box">
              <div className="box-inner text-white p-6 relative z-10">
                <p className="text-xl font-semibold">
                  What if you could be consistently thoughtful WITHOUT the constant mental strain?
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
