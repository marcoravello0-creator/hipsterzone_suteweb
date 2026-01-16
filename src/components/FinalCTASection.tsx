import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, MapPin } from "lucide-react";

const FinalCTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="section-padding bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Left accent border - magenta 6px with glow */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-[6px] bg-[#ff00aa]"
        style={{ boxShadow: "0 0 30px hsl(320 100% 50% / 0.5)" }}
      />
      
      {/* Background gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#ff00aa]/5 via-transparent to-[#00d4ff]/5" />
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              hsl(320 100% 50% / 0.3) 40px,
              hsl(320 100% 50% / 0.3) 41px
            )
          `
        }}
      />

      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-accent/10 blur-[250px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-secondary/10 blur-[250px] -translate-y-1/2" />

      {/* Geometric accents */}
      <div className="absolute top-20 right-20 w-20 h-20 border-2 border-[#00d4ff]/20 rotate-45" />
      <div className="absolute bottom-20 left-20 w-16 h-16 border-2 border-[#ff00aa]/20" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Headline */}
        <h2 className={`font-display font-bold text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-foreground mb-6 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`} style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.6)" }}>
          I PEZZI MIGLIORI<br />
          <span 
            className="inline-block mt-3"
            style={{ 
              color: "#ffff00",
              textShadow: "0 0 15px #ffff00, 0 0 30px rgba(255,255,0,0.5), 0 0 60px rgba(255,255,0,0.3)",
              animation: "neon-pulse 2s ease-in-out infinite"
            }}
          >
            NON ASPETTANO
          </span>
        </h2>

        {/* Subtext */}
        <p className={`font-serif italic text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-100 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          Ogni giorno qualcuno sceglie di essere riconoscibile.<br />
          Tu cosa scegli?
        </p>

        {/* Quote - with dramatic left border */}
        <blockquote className={`text-foreground text-lg md:text-xl mb-14 border-l-4 border-primary pl-6 text-left max-w-xl mx-auto transition-all duration-700 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`} style={{ borderLeftColor: "#ffff00", boxShadow: "-4px 0 20px hsl(60 100% 50% / 0.2)" }}>
          <p 
            className="font-serif italic"
            style={{ textShadow: "1px 1px 10px rgba(0,0,0,0.3)" }}
          >
            "Quando va via, non torna — perché era solo per te."
          </p>
        </blockquote>

        {/* CTAs - LARGER and more prominent */}
        <div className={`flex flex-col sm:flex-row gap-5 justify-center items-center transition-all duration-700 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <Button 
            variant="hero" 
            size="xl" 
            className="gap-3 min-w-[300px] text-base md:text-lg py-7"
            onClick={() => window.open("https://wa.me/393465296610", "_blank")}
            style={{
              boxShadow: "0 0 40px hsl(60 100% 50% / 0.5), 0 15px 50px rgba(0,0,0,0.5)"
            }}
          >
            <MessageCircle className="w-6 h-6" />
            SCRIVIMI SU WHATSAPP
          </Button>
          <Button 
            variant="neonOutline" 
            size="lg"
            className="gap-3 py-6"
            onClick={() => window.open("https://maps.google.com/?q=Via+Fratelli+Melillo+1C,+Conversano,+BA,+Italy", "_blank")}
            style={{
              boxShadow: "0 8px 30px rgba(0,0,0,0.4)"
            }}
          >
            <MapPin className="w-5 h-5" />
            VIENI IN STORE
          </Button>
        </div>

        {/* Trust indicator */}
        <p className={`text-muted-foreground text-sm mt-12 transition-all duration-700 delay-400 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          Rispondo in 24 ore • Consulenza gratuita • Nessun obbligo
        </p>
      </div>
    </section>
  );
};

export default FinalCTASection;
