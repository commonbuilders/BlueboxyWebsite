import { ContainerScroll, CardSticky } from "@/components/ui/card-sticky";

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
          <h2 className="font-bold text-foreground mb-12 text-[44px]">Sound familiar?</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {problems.map((problem, index) => (
              <div key={index} className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border-l-4 border-red-400">
                <p className="text-lg text-red-700 dark:text-red-400 font-medium">"{problem}"</p>
              </div>
            ))}
          </div>
          <ContainerScroll className="max-w-3xl mx-auto space-y-6">
            <CardSticky index={0} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border">
              <p className="text-[28px] font-semibold text-foreground">You love her. You want to show it.</p>
            </CardSticky>
            
            <CardSticky index={1} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border">
              <p className="text-[22px] font-medium text-muted-foreground">But here's what happens: 
              You're juggling between work deadlines, finances, and life responsibilities. Adding "relationship manager" to your mental load is burning you out.</p>
            </CardSticky>
            
            <CardSticky index={2} className="bg-primary text-white p-6 rounded-xl shadow-lg">
              <p className="font-semibold text-[24px]">
                What if you could be consistently thoughtful WITHOUT the constant mental strain?
              </p>
            </CardSticky>
          </ContainerScroll>
        </div>
      </div>
    </section>
  );
}
