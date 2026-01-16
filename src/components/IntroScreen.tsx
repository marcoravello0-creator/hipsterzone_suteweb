import { useState, useEffect } from "react";
import { ArcaneOrb } from "@/components/ui/arcane-orb";
import logoImage from "@/assets/logo-hipster.jpg";

interface IntroScreenProps {
  onComplete: () => void;
}

const IntroScreen = ({ onComplete }: IntroScreenProps) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out after 3 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 3000);

    // Complete after fade animation (3.5s total)
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#1a1a1a] transition-opacity duration-700 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Arcane Orb Background */}
      <ArcaneOrb 
        className="absolute inset-0" 
        hue={55} 
        speed={0.6} 
        intensity={1.2} 
      />

      {/* Centered Logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="relative animate-scale-in"
          style={{ animationDuration: '1s', animationFillMode: 'both' }}
        >
          {/* Glow ring behind logo */}
          <div 
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,0,0.4) 0%, rgba(255,255,0,0) 70%)',
              transform: 'scale(1.5)',
              filter: 'blur(20px)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
          
          {/* Circular Logo */}
          <div 
            className="relative w-40 h-40 md:w-56 md:h-56 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-[#ffff00]"
            style={{
              boxShadow: '0 0 40px rgba(255,255,0,0.6), 0 0 80px rgba(255,255,0,0.3), inset 0 0 20px rgba(255,255,0,0.2)',
            }}
          >
            <img 
              src={logoImage} 
              alt="Hipster Zone Logo" 
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Text below logo */}
          <div 
            className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center animate-fade-in"
            style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
          >
            <p 
              className="text-[#ffff00] font-display text-lg md:text-xl tracking-[0.3em] uppercase"
              style={{
                textShadow: '0 0 10px rgba(255,255,0,0.8), 0 0 20px rgba(255,255,0,0.5)',
              }}
            >
              Loading...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroScreen;
