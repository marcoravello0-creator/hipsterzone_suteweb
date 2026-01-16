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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-12 md:py-20 lg:py-28 px-4 md:px-10 bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Left accent border */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-[4px] md:w-[6px] bg-[#ff00aa]"
        style={{ boxShadow: "0 0 20px hsl(320 100% 50% / 0.4)" }}
      />
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#ff00aa]/5 via-transparent to-[#00d4ff]/5" />

      {/* Decorative glows - smaller on mobile */}
      <div className="absolute top-1/2 left-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-accent/10 blur-[150px] md:blur-[250px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-secondary/10 blur-[150px] md:blur-[250px] -translate-y-1/2" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Headline */}
        <h2 className={`font-display font-bold text-2xl md:text-4xl lg:text-5xl xl:text-6xl text-foreground mb-4 md:mb-6 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`} style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.6)" }}>
          I PEZZI MIGLIORI<br />
          <span 
            className="inline-block mt-2 md:mt-3"
            style={{ 
              color: "#ffff00",
              textShadow: "0 0 15px #ffff00, 0 0 30px rgba(255,255,0,0.5)",
              animation: "neon-pulse 2s ease-in-out infinite"
            }}
          >
            NON ASPETTANO
          </span>
        </h2>

        {/* Subtext */}
        <p className={`font-serif italic text-sm md:text-xl text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-10 leading-relaxed transition-all duration-700 delay-100 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          Ogni giorno qualcuno sceglie di essere riconoscibile.<br />
          Tu cosa scegli?
        </p>

        {/* Quote */}
        <blockquote className={`text-foreground text-base md:text-xl mb-8 md:mb-14 border-l-3 md:border-l-4 border-primary pl-4 md:pl-6 text-left max-w-md md:max-w-xl mx-auto transition-all duration-700 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`} style={{ borderLeftColor: "#ffff00" }}>
          <p className="font-serif italic text-sm md:text-base">
            "Quando va via, non torna — perché era solo per te."
          </p>
        </blockquote>

        {/* CTAs */}
        <div className={`flex flex-col sm:flex-row gap-3 md:gap-5 justify-center items-center transition-all duration-700 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <Button 
            variant="hero" 
            size="lg" 
            className="gap-2 md:gap-3 w-full sm:w-auto min-w-0 sm:min-w-[280px] text-sm md:text-base py-5 md:py-6"
            onClick={() => window.open("https://wa.me/393465296610", "_blank")}
            style={{
              boxShadow: "0 0 30px hsl(60 100% 50% / 0.4), 0 10px 40px rgba(0,0,0,0.4)"
            }}
          >
            <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
            SCRIVIMI SU WHATSAPP
          </Button>
          <Button 
            variant="neonOutline" 
            size="default"
            className="gap-2 w-full sm:w-auto text-sm"
            onClick={() => window.open("https://maps.google.com/?q=Via+Fratelli+Melillo+1C,+Conversano,+BA,+Italy", "_blank")}
          >
            <MapPin className="w-4 h-4 md:w-5 md:h-5" />
            VIENI IN STORE
          </Button>
        </div>

        {/* Trust indicator */}
        <p className={`text-muted-foreground text-xs md:text-sm mt-8 md:mt-12 transition-all duration-700 delay-400 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          Rispondo in 24 ore • Consulenza gratuita • Nessun obbligo
        </p>
      </div>
    </section>
  );
};

export default FinalCTASection;
