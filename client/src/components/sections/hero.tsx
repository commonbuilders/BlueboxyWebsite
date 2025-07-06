import { Button } from "@/components/ui/button";
import { Shield, Zap, ArrowRight, PlayCircle, Clock } from "lucide-react";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="slide-in-left visible">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium mb-6 bg-orange-950 text-orange-300">
            <Zap className="w-4 h-4" />
            <span className="font-geist">AI-Powered Assistant</span>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-none text-stone-100">
            <span className="block font-light font-geist">Love better.</span>
            <span className="block font-light text-orange-200 font-geist">Think less.</span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl mt-2 font-geist font-light text-stone-200">Revolution</span>
          </h1>
          <p className="mt-6 text-lg max-w-xl font-geist text-stone-200">
            Your pocket wingman for real relationships. Transform your love life with AI-powered assistance that helps you be the partner she deserves.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={() => scrollToSection('pricing')}
              className="inline-flex items-center justify-center space-x-2 rounded-xl px-8 py-4 text-sm font-medium transform hover:scale-105 transition-all shadow-lg bg-stone-100 text-black hover:bg-stone-200"
            >
              <span className="font-geist">Become Unforgettable</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <img 
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" 
                  alt="Download on App Store" 
                  className="h-12 cursor-pointer hover:opacity-80 transition-opacity"
                />
                <img 
                  src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" 
                  alt="Get it on Google Play" 
                  className="h-12 cursor-pointer hover:opacity-80 transition-opacity"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-stone-200 mt-8">
            <Shield className="text-emerald-400" size={20} />
            <span className="font-medium font-geist">Millions of men freed from relationship brain fog</span>
          </div>
        </div>
        <div className="slide-in-right visible">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Happy couple together" 
              className="rounded-3xl shadow-2xl object-cover w-full h-96 lg:h-[600px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t to-transparent rounded-3xl from-white/20"></div>
            <div className="absolute bottom-6 left-6 backdrop-blur-sm px-4 py-2 rounded-xl bg-black/90">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium font-geist text-stone-100">Instant relationship insights</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
