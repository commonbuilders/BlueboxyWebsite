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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 fade-in visible">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-stone-100 mb-4 font-geist">
          Questions? We've got answers.
        </h2>
        <p className="text-lg text-stone-300 max-w-2xl mx-auto font-geist">
          Everything you need to know about BlueBoxy
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto space-y-6">
        {faqs.map((faq, index) => (
          <Collapsible key={index} open={openItems.includes(index)} onOpenChange={() => toggleItem(index)}>
            <div className="bg-stone-950/50 backdrop-blur-sm rounded-3xl border border-stone-800 hover:border-stone-700 transition-all">
              <CollapsibleTrigger className="w-full p-6 text-left font-medium text-stone-100 hover:bg-stone-900/50 transition-colors flex items-center justify-between rounded-3xl">
                <span className="font-geist text-lg">{faq.question}</span>
                <ChevronDown 
                  className={`transform transition-transform text-orange-400 ${openItems.includes(index) ? 'rotate-180' : ''}`}
                  size={20}
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="px-6 pb-6 text-stone-300 font-geist leading-relaxed">
                  {faq.answer}
                </div>
              </CollapsibleContent>
            </div>
          </Collapsible>
        ))}
      </div>
    </section>
  );
}
