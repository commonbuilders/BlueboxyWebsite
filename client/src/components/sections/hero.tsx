import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gradient-to-br from-muted to-blue-50 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Finally stop carrying the mental load of remembering everything{" "}
                <span className="text-primary">(while still being the thoughtful partner she needs)</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                BlueBoxy is the assistant that handles the work of sending consistent thoughtful messages, planning dates, and reminding you of the important things — so you can be the partner she's looking for without the mental load.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  onClick={() => scrollToSection('pricing')}
                  className="bg-primary text-white px-8 py-4 text-lg hover:bg-primary/90"
                  size="lg"
                >
                  Start Your Free Trial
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
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Shield className="text-accent" size={20} />
                <span className="font-medium">Millions of men freed from relationship brain fog</span>
              </div>
            </div>
            <div className="lg:order-last">
              <img 
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Happy couple together" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
