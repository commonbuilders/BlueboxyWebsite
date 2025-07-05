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
    <section id="pricing" className="py-20 bg-muted dark:bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Less than your Netflix subscription, infinitely more valuable
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-card dark:bg-card p-8 rounded-xl shadow-lg border-2 border-border">
              <h3 className="text-2xl font-bold text-foreground mb-4">Free Trial</h3>
              <ul className="space-y-3 mb-6">
                {freeTrialFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Check className="text-accent" size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-gray-600 text-white hover:bg-gray-700">
                Start Free Trial
              </Button>
            </div>
            <div className="bg-card dark:bg-card p-8 rounded-xl shadow-lg border-2 border-primary">
              <h3 className="text-2xl font-bold text-primary mb-4">Premium</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-foreground">$6</span>
                <span className="text-muted-foreground">/month or </span>
                <span className="text-2xl font-bold text-foreground">$60</span>
                <span className="text-muted-foreground">/year</span>
                <span className="text-accent font-medium"> (save 16%)</span>
              </div>
              <ul className="space-y-3 mb-6">
                {premiumFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Check className="text-accent" size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-primary text-white hover:bg-primary/90">
                Start Free Trial — No Credit Card Required
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
