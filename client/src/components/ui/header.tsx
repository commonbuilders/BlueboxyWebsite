import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-background dark:bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="text-white text-lg" fill="currentColor" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">BlueBoxy</h1>
          </div>
          <Button 
            onClick={() => scrollToSection('pricing')}
            className="bg-primary text-white hover:bg-primary/90"
          >
            Start Your Free Trial
          </Button>
        </div>
      </div>
    </header>
  );
}
