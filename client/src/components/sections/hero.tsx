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
      <div className="relative z-20 flex items-center justify-center min-h-screen px-6 mt-[8px] mb-[8px]">
        <div className="max-w-5xl mx-auto text-center">
          
          
          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl leading-loose font-bold text-white tracking-tighter mb-4 md:mb-6 pt-8 md:pt-12 pb-0 font-geist">
            <span className="block mb-[-40px] md:mb-0">Love Better</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-br from-blue-400 via-blue-500 to-cyan-500 pt-6 md:pt-4 lg:pt-8 pb-4 md:pb-4 lg:pb-6" style={{ fontFamily: "'Daniel Black', sans-serif" }}>Think Less</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl leading-relaxed text-gray-300 mx-auto mb-8 md:mb-12 px-4 font-geist">Your pocket wingman for real relationships. 
          The AI-powered relationship assistant for men</p>
          
          {/* Character Image */}
          <div className="mb-8 md:mb-12">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto">
              <div className="w-full h-full rounded-full border-4 border-blue-400/50 shadow-xl shadow-blue-500/20 bg-gradient-to-br from-blue-500/20 to-purple-600/20 backdrop-blur-sm flex items-center justify-center">
                <svg className="w-20 h-20 sm:w-24 sm:h-24 md:w-[120px] md:h-[120px] text-blue-400" viewBox="0 0 120 120">
                  {/* Character Head */}
                  <circle cx="60" cy="45" r="25" fill="currentColor" fillOpacity="0.8"/>
                  
                  {/* Character Body */}
                  <rect x="45" y="65" width="30" height="35" rx="15" fill="currentColor" fillOpacity="0.7"/>
                  
                  {/* Character Arms */}
                  <circle cx="35" cy="75" r="8" fill="currentColor" fillOpacity="0.6"/>
                  <circle cx="85" cy="75" r="8" fill="currentColor" fillOpacity="0.6"/>
                  
                  {/* Character Eyes */}
                  <circle cx="53" cy="40" r="3" fill="white"/>
                  <circle cx="67" cy="40" r="3" fill="white"/>
                  
                  {/* Character Smile */}
                  <path d="M 50 50 Q 60 55 70 50" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  
                  {/* AI Symbol */}
                  <circle cx="60" cy="25" r="8" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2" opacity="0.8"/>
                  <circle cx="60" cy="25" r="4" fill="currentColor" opacity="0.9"/>
                </svg>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-full"></div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 justify-center items-center mb-8 md:mb-16 px-4">
            <button 
              onClick={() => scrollToSection('pricing')}
              className="w-full sm:w-auto transition-all duration-200 transform hover:scale-105 shadow-blue-500/25 font-semibold text-white bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 rounded-lg py-3 px-6 md:py-4 md:px-8 shadow-lg font-geist text-sm md:text-base"
            >
              Become Unforgettable
            </button>
            <div className="flex flex-col sm:flex-row gap-2 sm:space-x-2">
              <img 
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" 
                alt="Download on App Store" 
                className="h-10 md:h-12 cursor-pointer hover:opacity-80 transition-opacity"
              />
              <img 
                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" 
                alt="Get it on Google Play" 
                className="h-10 md:h-12 cursor-pointer hover:opacity-80 transition-opacity"
              />
            </div>
          </div>
          
          
        </div>
      </div>
    </section>
  );
}