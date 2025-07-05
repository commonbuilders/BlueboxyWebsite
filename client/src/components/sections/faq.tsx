import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "Is this just for struggling relationships?",
      answer: "Not at all. BlueBoxy is for any man who wants to be more thoughtful and present. Whether you're dating, engaged, or married 20 years."
    },
    {
      question: "Will she know I'm using an app?",
      answer: "BlueBoxy helps you be more thoughtful, but the actions are all yours. It's like having a personal assistant who reminds you what matters."
    },
    {
      question: "How is this different from just setting reminders?",
      answer: "BlueBoxy learns her personality type and preferences to give you personalized suggestions. It's not just \"remember anniversary\" — it's \"here's exactly how to make it special for her.\""
    },
    {
      question: "What if I'm too busy to even use an app?",
      answer: "That's exactly why you need this. If you can send a text, you're good. Simple interface, one-tap actions, zero learning curve, literally only 30 seconds of your time."
    }
  ];

  return (
    <section className="py-20 bg-background dark:bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Questions? We've got answers.
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Collapsible key={index} open={openItems.includes(index)} onOpenChange={() => toggleItem(index)}>
                <div className="bg-muted dark:bg-muted rounded-xl">
                  <CollapsibleTrigger className="w-full p-6 text-left font-medium text-foreground hover:bg-muted/80 dark:hover:bg-muted/80 transition-colors flex items-center justify-between">
                    <span>{faq.question}</span>
                    <ChevronDown 
                      className={`transform transition-transform ${openItems.includes(index) ? 'rotate-180' : ''}`}
                      size={20}
                    />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="px-6 pb-6 text-muted-foreground">
                      {faq.answer}
                    </div>
                  </CollapsibleContent>
                </div>
              </Collapsible>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
