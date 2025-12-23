import { Button } from "@/components/ui/button";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="w-full h-full rounded-full border-3 border-white/30 shadow-xl shadow-black/20 bg-gradient-to-br from-white/10 to-blue-100/10 backdrop-blur-sm flex items-center justify-center">
              <svg width="80" height="80" viewBox="0 0 120 120" className="text-white">
                {/* Character Head */}
                <circle cx="60" cy="45" r="25" fill="currentColor" fillOpacity="0.9"/>
                
                {/* Character Body */}
                <rect x="45" y="65" width="30" height="35" rx="15" fill="currentColor" fillOpacity="0.8"/>
                
                {/* Character Arms */}
                <circle cx="35" cy="75" r="8" fill="currentColor" fillOpacity="0.7"/>
                <circle cx="85" cy="75" r="8" fill="currentColor" fillOpacity="0.7"/>
                
                {/* Character Eyes */}
                <circle cx="53" cy="40" r="3" fill="blue"/>
                <circle cx="67" cy="40" r="3" fill="blue"/>
                
                {/* Character Smile */}
                <path d="M 50 50 Q 60 55 70 50" stroke="blue" strokeWidth="2" fill="none" strokeLinecap="round"/>
                
                {/* Crown/Success symbol */}
                <path d="M 45 25 L 50 15 L 55 25 L 60 15 L 65 25 L 70 15 L 75 25 L 70 30 L 50 30 Z" fill="gold" opacity="0.9"/>
              </svg>
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-6">
            Your brain is full. Your relationship shouldn't suffer for it.
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Stop choosing between career success and relationship success. BlueBoxy handles the mental logistics so you can excel at both.
          </p>
          <Button className="bg-white text-primary px-8 py-4 text-lg hover:bg-gray-100 mb-4">
            Free Your Mental Space Now
          </Button>
          <p className="text-sm opacity-75 mb-8">3 days free • No credit card • Cancel anytime</p>
          
          <div className="flex justify-center space-x-4 mb-8">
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
    </section>
  );
}
