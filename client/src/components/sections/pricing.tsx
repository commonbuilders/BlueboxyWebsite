import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Pricing() {
  const freeTrialFeatures = [
    "3 days of mental freedom",
    "No credit card needed",
    "Cancel with one click"
  ];

  const premiumFeatures = [
    "Save 10+ hours monthly on relationship mental load",
    "Prevent 100% of \"I forgot\" arguments",
    "Worth it? One forgotten anniversary dinner costs more than a full year"
  ];

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 fade-in visible">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-stone-100 mb-4 font-geist">
          Less than your Netflix subscription, infinitely more valuable
        </h2>
        <p className="text-lg text-stone-300 max-w-2xl mx-auto font-geist">
          One forgotten anniversary dinner costs more than a full year of BlueBoxy
        </p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-stone-950/50 backdrop-blur-sm p-8 rounded-3xl border border-stone-800 hover:border-stone-700 transition-all">
          <h3 className="text-2xl font-bold text-stone-100 mb-6 font-geist">Free Trial</h3>
          <ul className="space-y-4 mb-8">
            {freeTrialFeatures.map((feature, index) => (
              <li key={index} className="flex items-center space-x-3">
                <Check className="text-emerald-400" size={20} />
                <span className="text-stone-200 font-geist">{feature}</span>
              </li>
            ))}
          </ul>
          <Button className="w-full inline-flex items-center justify-center rounded-xl px-8 py-4 text-sm font-medium transition-all border border-stone-700 text-stone-300 hover:border-stone-600 hover:bg-stone-950">
            <span className="font-geist">Start Free Trial</span>
          </Button>
        </div>
        
        <div className="bg-stone-950/50 backdrop-blur-sm p-8 rounded-3xl border-2 border-orange-400 hover:border-orange-300 transition-all relative">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <span className="bg-orange-400 text-black px-4 py-1 rounded-full text-sm font-semibold font-geist">
              Most Popular
            </span>
          </div>
          <h3 className="text-2xl font-bold text-orange-400 mb-6 font-geist">Premium</h3>
          <div className="mb-6">
            <span className="text-4xl font-bold text-stone-100 font-geist">$6</span>
            <span className="text-stone-300 font-geist">/month or </span>
            <span className="text-3xl font-bold text-stone-100 font-geist">$60</span>
            <span className="text-stone-300 font-geist">/year</span>
            <span className="text-emerald-400 font-medium font-geist"> (save 16%)</span>
          </div>
          <ul className="space-y-4 mb-8">
            {premiumFeatures.map((feature, index) => (
              <li key={index} className="flex items-center space-x-3">
                <Check className="text-emerald-400" size={20} />
                <span className="text-stone-200 font-geist">{feature}</span>
              </li>
            ))}
          </ul>
          <Button className="w-full inline-flex items-center justify-center rounded-xl px-8 py-4 text-sm font-medium transform hover:scale-105 transition-all shadow-lg bg-stone-100 text-black hover:bg-stone-200">
            <span className="font-geist">Start Free Trial — No Credit Card Required</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
