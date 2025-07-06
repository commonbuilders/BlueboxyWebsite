import { Heart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md border-b fade-in visible bg-black/85 border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 text-xl font-semibold tracking-tight transition-colors text-stone-100 hover:text-orange-400">
            <Heart className="w-6 h-6 text-orange-400" fill="currentColor" />
            <span className="font-geist">BlueBoxy</span>
          </a>
          
          {/* Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-sm font-medium transition-colors font-geist hover:text-stone-100 text-stone-200">Home</a>
            <a href="#features" className="text-sm font-medium transition-colors font-geist hover:text-stone-100 text-stone-200">Features</a>
            <a href="#pricing" className="text-sm font-medium transition-colors font-geist hover:text-stone-100 text-stone-200">Pricing</a>
            <a href="#about" className="text-sm font-medium transition-colors font-geist hover:text-stone-100 text-stone-200">About</a>
          </nav>
          
          {/* Right */}
          <div className="flex items-center space-x-3">
            <Button 
              onClick={() => scrollToSection('pricing')}
              className="inline-flex items-center justify-center space-x-2 rounded-xl px-6 py-3 text-sm font-medium transform hover:scale-105 transition-all shadow-lg bg-stone-100 text-black hover:bg-stone-200"
            >
              <span className="font-geist">Become Unforgettable</span>
            </Button>
            
            <button id="menuBtn" className="md:hidden p-2 rounded-lg transition-colors hover:bg-stone-900">
              <Menu className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
        
        {/* Mobile Nav */}
        <div id="mobileNav" className="hidden md:hidden pb-4 border-t mt-4 pt-4 border-stone-900">
          <nav className="flex flex-col space-y-1">
            <a href="#home" className="text-sm font-medium py-3 px-3 rounded-lg transition-colors font-geist hover:bg-stone-950">Home</a>
            <a href="#features" className="text-sm font-medium py-3 px-3 rounded-lg transition-colors font-geist hover:bg-stone-950">Features</a>
            <a href="#pricing" className="text-sm font-medium py-3 px-3 rounded-lg transition-colors font-geist hover:bg-stone-950">Pricing</a>
            <a href="#about" className="text-sm font-medium py-3 px-3 rounded-lg transition-colors font-geist hover:bg-stone-950">About</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
