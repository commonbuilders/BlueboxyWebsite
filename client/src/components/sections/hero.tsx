import { Button } from "@/components/ui/button";
import { Shield, Zap, ArrowRight, Heart, MessageCircle, Calendar } from "lucide-react";
import { useEffect, useRef } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number, height: number, imageData: ImageData, data: Uint8ClampedArray;
    const SCALE = 2;
    
    function resizeCanvas() {
      if (!canvas || !ctx) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      width = Math.floor(canvas.width / SCALE);
      height = Math.floor(canvas.height / SCALE);
      imageData = ctx.createImageData(width, height);
      data = imageData.data;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    let startTime = Date.now();
    
    const SIN_TABLE = new Float32Array(1024);
    const COS_TABLE = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const angle = (i / 1024) * Math.PI * 2;
      SIN_TABLE[i] = Math.sin(angle);
      COS_TABLE[i] = Math.cos(angle);
    }
    
    function fastSin(x: number) {
      const index = Math.floor(((x % (Math.PI * 2)) / (Math.PI * 2)) * 1024) & 1023;
      return SIN_TABLE[index];
    }
    
    function fastCos(x: number) {
      const index = Math.floor(((x % (Math.PI * 2)) / (Math.PI * 2)) * 1024) & 1023;
      return COS_TABLE[index];
    }
    
    function render() {
      if (!ctx || !canvas) return;
      
      const time = (Date.now() - startTime) * 0.001;
      
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const u_x = (2 * x - width) / height;
          const u_y = (2 * y - height) / height;
          
          let a = 0;
          let d = 0;
          
          for (let i = 0; i < 4; i++) {
            a += fastCos(i - d + time * 0.5 - a * u_x);
            d += fastSin(i * u_y + a);
          }
          
          const wave = (fastSin(a) + fastCos(d)) * 0.5;
          const intensity = 0.3 + 0.4 * wave;
          
          const baseVal = 0.1 + 0.15 * fastCos(u_x + u_y + time * 0.3);
          
          const blueAccent = 0.2 * fastSin(a * 1.5 + time * 0.2);
          const purpleAccent = 0.15 * fastCos(d * 2 + time * 0.1);
          
          const r = Math.max(0, Math.min(1, baseVal + purpleAccent * 0.8)) * intensity;
          const g = Math.max(0, Math.min(1, baseVal + blueAccent * 0.6)) * intensity;
          const b = Math.max(0, Math.min(1, baseVal + blueAccent * 1.2 + purpleAccent * 0.4)) * intensity;
          
          const finalR = r * 255;
          const finalG = g * 255;
          const finalB = b * 255;
          
          const index = (y * width + x) * 4;
          data[index] = finalR;
          data[index + 1] = finalG;
          data[index + 2] = finalB;
          data[index + 3] = 255;
        }
      }
      
      ctx.putImageData(imageData, 0, 0);
      if (SCALE > 1) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(canvas, 0, 0, width, height, 0, 0, canvas.width, canvas.height);
      }
      
      requestAnimationFrame(render);
    }
    
    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-gray-900">
      {/* Wave Animation Background */}
      <div className="absolute inset-0">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gray-900/40"></div>
      
      {/* Hero Content */}
      <div className="relative z-20 flex items-center justify-center min-h-screen px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center text-xs text-gray-300 bg-gray-800/60 border-gray-700/50 border rounded-full mb-8 pt-1 pr-3 pb-1 pl-3 backdrop-blur-sm">
            <Zap className="w-3 h-3 mr-2" />
            AI-Powered Relationship Assistant
          </div>
          
          {/* Main Heading */}
          <h1 className="md:text-7xl lg:text-8xl leading-tight text-5xl font-bold text-white tracking-tighter mb-6 pt-0 pb-0 font-geist">
            <span className="block">Love Better</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-br from-blue-400 via-blue-500 to-cyan-500 pb-2">Think Less</span>
          </h1>
          
          {/* Subheading */}
          <p className="md:text-2xl max-w-3xl leading-relaxed text-xl text-gray-300 mr-auto mb-12 ml-auto font-geist">
            Your pocket wingman for real relationships. Transform your love life with AI-powered assistance that helps you be the partner she deserves.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={() => scrollToSection('pricing')}
              className="transition-all duration-200 transform hover:scale-105 shadow-blue-500/25 font-semibold text-white bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 rounded-lg pt-4 pr-8 pb-4 pl-8 shadow-lg font-geist"
            >
              Become Unforgettable
            </button>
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
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="hover:bg-gray-700/40 transition-all duration-300 text-center bg-gray-800/30 border-gray-700/30 border rounded-xl pt-6 pr-6 pb-6 pl-6 backdrop-blur-sm">
              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4 mx-auto">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2 font-geist">Smart Messages</h3>
              <p className="text-gray-400 text-sm font-geist">AI-crafted messages that feel authentic and show you care.</p>
            </div>
            
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-xl p-6 hover:bg-gray-700/40 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg mb-4 flex items-center justify-center mx-auto">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2 font-geist">Never Forget</h3>
              <p className="text-gray-400 text-sm font-geist">Intelligent reminders for anniversaries, dates, and special moments.</p>
            </div>
            
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-xl p-6 hover:bg-gray-700/40 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg mb-4 flex items-center justify-center mx-auto">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2 font-geist">Relationship Coach</h3>
              <p className="text-gray-400 text-sm font-geist">Personalized insights to strengthen your connection every day.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center text-gray-400">
          <span className="text-sm mb-2 font-geist">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}