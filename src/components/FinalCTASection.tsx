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
      {/* Left accent border - magenta 4px #ff00aa */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
      
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-accent/10 blur-[200px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-secondary/10 blur-[200px] -translate-y-1/2" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Headline */}
        <h2 className={`font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          I PEZZI MIGLIORI<br />
          <span className="text-primary animate-neon-pulse inline-block mt-2">NON ASPETTANO</span>
        </h2>

        {/* Subtext */}
        <p className={`font-serif italic text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-100 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          Ogni giorno qualcuno sceglie di essere riconoscibile.<br />
          Tu cosa scegli?
        </p>

        {/* Quote - with left border */}
        <blockquote className={`text-foreground text-lg md:text-xl mb-12 border-l-4 border-primary pl-6 text-left max-w-xl mx-auto transition-all duration-700 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <p className="font-serif italic">
            "Quando va via, non torna — perché era solo per te."
          </p>
        </blockquote>

        {/* CTAs */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <Button 
            variant="hero" 
            size="xl" 
            className="gap-3 min-w-[280px]"
            onClick={() => window.open("https://wa.me/393465296610", "_blank")}
          >
            <MessageCircle className="w-6 h-6" />
            SCRIVIMI SU WHATSAPP
          </Button>
          <Button 
            variant="neonOutline" 
            size="lg"
            className="gap-3"
            onClick={() => window.open("https://maps.google.com/?q=Via+Fratelli+Melillo+1C,+Conversano,+BA,+Italy", "_blank")}
          >
            <MapPin className="w-5 h-5" />
            VIENI IN STORE
          </Button>
        </div>

        {/* Trust indicator */}
        <p className={`text-muted-foreground text-sm mt-10 transition-all duration-700 delay-400 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          Rispondo in 24 ore • Consulenza gratuita • Nessun obbligo
        </p>
      </div>
    </section>
  );
};

export default FinalCTASection;
