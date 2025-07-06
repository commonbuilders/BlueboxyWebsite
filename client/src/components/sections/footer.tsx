import { Heart, Lock, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="text-white text-lg" fill="currentColor" />
            </div>
            <h3 className="text-2xl font-bold">BlueBoxy</h3>
          </div>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8">
            <div className="flex items-center space-x-2">
              <Lock className="text-accent" size={20} />
              <span>Your data is encrypted and never shared</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageCircle className="text-accent" size={20} />
              <span>24/7 support from real humans</span>
            </div>
          </div>
          <div className="text-gray-400 text-sm">
            <p>© 2025 CommonBuilders LLC. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
