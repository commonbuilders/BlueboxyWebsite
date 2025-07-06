import { Heart, Lock, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <Heart className="w-8 h-8 text-orange-400" fill="currentColor" />
            <h3 className="text-3xl font-bold text-stone-100 font-geist">BlueBoxy</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 p-4 rounded-2xl bg-stone-950/50 border border-stone-800">
              <Lock className="text-emerald-400" size={20} />
              <span className="text-stone-200 font-geist">Your data is encrypted and never shared</span>
            </div>
            <div className="flex items-center justify-center space-x-3 p-4 rounded-2xl bg-stone-950/50 border border-stone-800">
              <MessageCircle className="text-emerald-400" size={20} />
              <span className="text-stone-200 font-geist">24/7 support from real humans</span>
            </div>
          </div>
          
          <div className="border-t border-stone-800 pt-8">
            <p className="text-stone-400 text-sm font-geist">
              © 2025 CommonBuilders LLC. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
