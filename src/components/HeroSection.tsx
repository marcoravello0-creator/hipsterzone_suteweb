import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToNext = () => {
    const nextSection = document.getElementById("social-proof");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay - STRAIGHT EDGES, NO WAVES */}
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#1a1a1a]/85" />
        {/* Gradient overlay - straight, no curves */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1a1a]/60 to-[#1a1a1a]" />
      </div>

      {/* Decorative neon elements */}
      <div className="absolute top-1/4 left-10 w-40 h-40 bg-accent/20 blur-[120px]" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-secondary/20 blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 blur-[200px]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Logo - SHARP corners */}
        <div 
          className="mb-10 inline-flex items-center justify-center w-20 h-20 border-2 border-primary bg-[#1a1a1a]/90 backdrop-blur-sm animate-scale-in"
          style={{ animationDelay: "0.1s", animationFillMode: "both" }}
        >
          <span className="text-primary font-display font-black text-2xl">HZ</span>
        </div>

        {/* Main headline - white, Poppins Bold, spaced */}
        <h1 
          className="font-display font-bold text-4xl md:text-5xl lg:text-7xl text-foreground mb-6 tracking-[0.05em] animate-fade-in"
          style={{ animationDelay: "0.2s", animationFillMode: "both" }}
        >
          NON FACCIO SOLO VESTITI
        </h1>

        {/* Sub headline - yellow #ffff00, 96px equivalent, glowing pulse */}
        <h2 
          className="font-display font-black text-3xl md:text-5xl lg:text-[5.5rem] leading-tight text-primary animate-neon-pulse animate-fade-in"
          style={{ animationDelay: "0.4s", animationFillMode: "both" }}
        >
          RENDO LE PERSONE RICONOSCIBILI
        </h2>

        {/* Subtext */}
        <p 
          className="font-serif italic text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mt-8 mb-12 leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.6s", animationFillMode: "both" }}
        >
          Trasformo capi in identità personali. Ogni pezzo racconta una storia.
        </p>

        {/* CTA Button - yellow, sharp corners, hover skew+glow */}
        <div 
          className="animate-fade-in"
          style={{ animationDelay: "0.8s", animationFillMode: "both" }}
        >
          <Button 
            variant="hero" 
            size="xl"
            onClick={scrollToNext}
            className="min-w-[280px]"
          >
            Scopri Come Funziona
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-scroll-indicator"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-10 h-10" />
      </button>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
};

export default HeroSection;
