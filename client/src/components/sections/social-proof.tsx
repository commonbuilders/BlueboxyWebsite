import { Star } from "lucide-react";
import { useEffect, useRef } from "react";

export default function SocialProof() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    function fastSin(x: number) {
      x = x % (2 * Math.PI);
      if (x < 0) x += 2 * Math.PI;
      if (x < Math.PI) {
        return x < Math.PI / 2 ? 16 * x / Math.PI - 16 * x * x / (Math.PI * Math.PI) :
               16 * (Math.PI - x) / Math.PI - 16 * (Math.PI - x) * (Math.PI - x) / (Math.PI * Math.PI);
      } else {
        x -= Math.PI;
        return x < Math.PI / 2 ? -(16 * x / Math.PI - 16 * x * x / (Math.PI * Math.PI)) :
               -(16 * (Math.PI - x) / Math.PI - 16 * (Math.PI - x) * (Math.PI - x) / (Math.PI * Math.PI));
      }
    }

    function fastCos(x: number) {
      return fastSin(x + Math.PI / 2);
    }

    function render() {
      const time = Date.now() * 0.001;
      
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const nx = x / width - 0.5;
          const ny = y / height - 0.5;
          
          const wave1 = fastSin(nx * 6 + time * 0.5) * 0.15;
          const wave2 = fastSin(ny * 4 + time * 0.3) * 0.1;
          const wave3 = fastSin((nx + ny) * 3 + time * 0.2) * 0.12;
          
          const combined = wave1 + wave2 + wave3;
          
          const baseColor = Math.abs(combined) * 0.7 + 0.3;
          
          const r = Math.floor(baseColor * 60 + combined * 40);
          const g = Math.floor(baseColor * 80 + combined * 60); 
          const b = Math.floor(baseColor * 180 + combined * 100);
          
          const index = (y * width + x) * 4;
          data[index] = Math.max(0, Math.min(255, r));
          data[index + 1] = Math.max(0, Math.min(255, g));
          data[index + 2] = Math.max(0, Math.min(255, b));
          data[index + 3] = 255;
        }
      }
      
      ctx.putImageData(imageData, 0, 0);
      ctx.drawImage(canvas, 0, 0, width, height, 0, 0, canvas.width, canvas.height);
      
      requestAnimationFrame(render);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const testimonials = [
    {
      quote: "My wife actually asked what changed. I'm more attentive, I remember the small things, and our relationship feels like when we were dating again.",
      author: "Michael R., married 8 years"
    },
    {
      quote: "I used to forget everything. Now I'm the one suggesting date nights and checking in when she's stressed. BlueBoxy made me the partner I always wanted to be.",
      author: "James T., together 5 years"
    },
    {
      quote: "It's not about the app doing the work for you — it's about having a system that helps you show up consistently. Game changer.",
      author: "David L., engaged"
    }
  ];

  const StarRating = () => (
    <div className="flex text-yellow-400 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={20} fill="currentColor" />
      ))}
    </div>
  );

  return (
    <section className="relative py-20 min-h-screen overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-10"
        style={{ zIndex: 0 }}
      />
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="w-full h-full rounded-full border-2 border-blue-400/30 shadow-lg shadow-blue-500/10 bg-gradient-to-br from-blue-500/10 to-purple-600/10 backdrop-blur-sm flex items-center justify-center">
                <svg width="60" height="60" viewBox="0 0 120 120" className="text-blue-400">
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
                  
                  {/* Thumbs Up */}
                  <ellipse cx="90" cy="45" rx="5" ry="8" fill="gold" opacity="0.8" transform="rotate(20 90 45)"/>
                </svg>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-foreground text-center">Join thousands of men who became her favorite notification</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card dark:bg-card p-8 rounded-xl shadow-lg">
                <StarRating />
                <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                <p className="text-sm text-muted-foreground">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
