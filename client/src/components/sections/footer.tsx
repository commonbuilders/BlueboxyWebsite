import { Lock, MessageCircle } from "lucide-react";
import logoImage from "@assets/gradient_1766559542407.png";

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center mb-8">
            <img src={logoImage} alt="BlueBoxy" className="h-12" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 p-4 rounded-2xl bg-stone-950/50 border border-stone-800">
              <Lock className="text-blue-400" size={20} />
              <span className="text-stone-200 font-geist">Your data is encrypted and never shared</span>
            </div>
            <div className="flex items-center justify-center space-x-3 p-4 rounded-2xl bg-stone-950/50 border border-stone-800">
              <MessageCircle className="text-blue-400" size={20} />
              <span className="text-stone-200 font-geist">24/7 support from real humans</span>
            </div>
          </div>
          
          <div className="border-t border-stone-800 pt-8">
            <a href="/contact" className="text-stone-400 text-sm font-geist hover:text-stone-300 transition-colors mb-4 inline-block" data-testid="link-contact">
              Contact Us
            </a>
            <p className="text-stone-400 text-sm font-geist">
              © 2025 CommonBuilders LLC. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
