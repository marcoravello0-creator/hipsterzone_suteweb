import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import logoHz from "@/assets/logo-hz.jpg";

const HeroSection = () => {
  const scrollToNext = () => {
    const nextSection = document.getElementById("transformation");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-[85vh] md:min-h-screen flex items-end overflow-hidden pt-[60px] md:pt-[70px]">
      {/* Background image with layered overlays */}
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="" 
          className="w-full h-full object-cover"
        />
        
        {/* Layer 1: Dark base overlay */}
        <div className="absolute inset-0 bg-[#1a1a1a]/80" />
        
        {/* Layer 2: Teal gradient from top */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f2f2f]/40 via-transparent to-[#1a1a1a]" />
        
        {/* Layer 3: Noise texture overlay */}
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        
        {/* Layer 4: Diagonal lines decoration - hidden on mobile */}
        <div 
          className="absolute inset-0 opacity-[0.03] hidden md:block"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 50px,
              hsl(191 100% 50% / 0.3) 50px,
              hsl(191 100% 50% / 0.3) 51px
            )`
          }}
        />
      </div>

      {/* Decorative neon blurs - smaller on mobile */}
      <div className="absolute top-1/4 left-5 md:left-10 w-32 md:w-64 h-32 md:h-64 bg-[#00d4ff]/25 blur-[100px] md:blur-[150px]" />
      <div className="absolute bottom-1/4 right-5 md:right-10 w-40 md:w-72 h-40 md:h-72 bg-[#ff00aa]/20 blur-[100px] md:blur-[150px]" />
      <div className="absolute top-1/3 left-1/3 w-[200px] md:w-[500px] h-[200px] md:h-[500px] bg-[#ffff00]/5 blur-[150px] md:blur-[250px]" />

      {/* Geometric accent lines - hidden on mobile */}
      <div className="absolute top-[70px] left-0 w-[2px] h-[40%] bg-gradient-to-b from-[#00d4ff] to-transparent opacity-50 hidden md:block" />
      <div className="absolute bottom-0 right-20 w-[2px] h-[30%] bg-gradient-to-t from-[#ff00aa] to-transparent opacity-40 hidden md:block" />
      <div className="absolute top-[100px] right-[15%] w-[100px] h-[2px] bg-[#00d4ff]/30 hidden md:block" />
      <div className="absolute bottom-[20%] left-[10%] w-[150px] h-[2px] bg-[#ff00aa]/20 hidden md:block" />

      {/* Logo HZ - Top right, smaller on mobile */}
      <div 
        className="absolute top-[80px] md:top-[130px] right-4 md:right-16 w-[70px] h-[70px] md:w-[130px] md:h-[130px] rounded-full overflow-hidden border-2 border-primary z-20 animate-scale-in"
        style={{ 
          animationDelay: "0.1s", 
          animationFillMode: "both",
          boxShadow: "0 0 25px hsl(60 100% 50% / 0.5), 0 0 50px hsl(60 100% 50% / 0.25)"
        }}
      >
        <img 
          src={logoHz} 
          alt="Hipster Zone Logo" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content - ASYMMETRIC, LEFT aligned */}
      <div className="relative z-10 w-full px-4 md:px-10 lg:px-16 pb-8 md:pb-32 max-w-[1400px]">
        <div className="max-w-4xl">
          {/* H1 - Top left, with text stroke effect */}
          <h1 
            className="font-display font-bold text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground mb-2 md:mb-6 tracking-[0.04em] md:tracking-[0.15em] leading-[1.1] animate-fade-in"
            style={{ 
              animationDelay: "0.2s", 
              animationFillMode: "both",
              textShadow: "2px 4px 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.5)",
              WebkitTextStroke: "0.5px hsl(191 100% 50% / 0.3)"
            }}
          >
            NON FACCIO SOLO VESTITI
          </h1>

          {/* H2 - Yellow with DRAMATIC glow */}
          <h2 
            className="font-display font-black text-[1.85rem] sm:text-3xl md:text-4xl lg:text-5xl xl:text-[5.5rem] leading-[1.05] mb-4 md:mb-10 animate-fade-in"
            style={{ 
              animationDelay: "0.4s", 
              animationFillMode: "both",
              color: "#ffff00",
              letterSpacing: "0.06em",
              textShadow: `
                0 0 10px #ffff00,
                0 0 20px #ffff00,
                0 0 40px rgba(255,255,0,0.6),
                0 0 80px rgba(255,255,0,0.3),
                2px 4px 30px rgba(0,0,0,0.8)
              `,
              animation: "neon-pulse 2s ease-in-out infinite, fade-in 0.8s ease-out 0.4s both"
            }}
          >
            RENDO LE PERSONE RICONOSCIBILI
          </h2>

          {/* Subtext - Left aligned */}
          <p 
            className="font-serif italic text-base sm:text-lg md:text-xl text-[#b0b0b0] max-w-md md:max-w-xl mb-5 md:mb-12 leading-relaxed animate-fade-in"
            style={{ animationDelay: "0.6s", animationFillMode: "both" }}
          >
            Trasformo capi in identità personali. Ogni pezzo racconta una storia.
          </p>

          {/* CTA Button - Left aligned, smaller on mobile */}
          <div 
            className="animate-fade-in"
            style={{ animationDelay: "0.8s", animationFillMode: "both" }}
          >
            <Button 
              variant="hero" 
              size="lg"
              onClick={scrollToNext}
              className="w-full sm:w-auto min-w-0 sm:min-w-[280px] text-sm md:text-base py-4 md:py-6"
              style={{
                boxShadow: "0 0 30px hsl(60 100% 50% / 0.5), 0 10px 40px rgba(0,0,0,0.5)"
              }}
            >
              Scopri Come Funziona
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-scroll-indicator z-20"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-8 h-8 md:w-10 md:h-10" />
      </button>

      {/* Bottom decorative line - Cyan glow */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00d4ff]"
        style={{ boxShadow: "0 0 15px hsl(191 100% 50% / 0.5), 0 0 30px hsl(191 100% 50% / 0.3)" }}
      />
    </section>
  );
};

export default HeroSection;
