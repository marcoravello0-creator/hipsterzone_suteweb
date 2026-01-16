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
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>

      {/* Decorative neon elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-neon-magenta/20 blur-[100px]" />
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-neon-cyan/20 blur-[100px]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Logo placeholder */}
        <div className="mb-8 inline-flex items-center justify-center w-20 h-20 border-2 border-primary bg-background/80 backdrop-blur-sm">
          <span className="text-primary font-display font-black text-2xl">HZ</span>
        </div>

        {/* Main headline */}
        <h1 
          className="font-display font-bold text-4xl md:text-5xl lg:text-7xl text-foreground mb-4 tracking-tight animate-fade-in"
          style={{ animationDelay: "0.2s", animationFillMode: "both" }}
        >
          NON FACCIO SOLO VESTITI
        </h1>

        {/* Sub headline with neon effect */}
        <h2 
          className="font-display font-black text-3xl md:text-5xl lg:text-7xl text-neon-yellow mb-8 animate-fade-in"
          style={{ animationDelay: "0.4s", animationFillMode: "both" }}
        >
          RENDO LE PERSONE RICONOSCIBILI
        </h2>

        {/* Subtext */}
        <p 
          className="font-serif italic text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.6s", animationFillMode: "both" }}
        >
          Trasformo capi in identità personali. Ogni pezzo racconta una storia.
        </p>

        {/* CTA Button */}
        <div 
          className="animate-fade-in"
          style={{ animationDelay: "0.8s", animationFillMode: "both" }}
        >
          <Button 
            variant="hero" 
            size="xl"
            onClick={scrollToNext}
          >
            Scopri Come Funziona
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-scroll-indicator"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default HeroSection;
