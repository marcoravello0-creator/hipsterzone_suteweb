import { Button } from "@/components/ui/button";
import { MessageCircle, MapPin } from "lucide-react";

const FinalCTASection = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Left accent border - magenta */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
      
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent/10 blur-[200px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-secondary/10 blur-[200px] -translate-y-1/2" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Headline */}
        <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
          I PEZZI MIGLIORI<br />
          <span className="text-neon-yellow animate-neon-pulse">NON ASPETTANO</span>
        </h2>

        {/* Subtext */}
        <p className="font-serif italic text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          Ogni giorno qualcuno sceglie di essere riconoscibile.<br />
          Tu cosa scegli?
        </p>

        {/* Quote */}
        <blockquote className="text-foreground text-lg md:text-xl mb-12 border-l-4 border-primary pl-6 text-left max-w-xl mx-auto">
          <p className="font-serif italic">
            "Quando va via, non torna — perché era solo per te."
          </p>
        </blockquote>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="hero" 
            size="xl" 
            className="gap-3"
            onClick={() => window.open("https://wa.me/393465296610", "_blank")}
          >
            <MessageCircle className="w-5 h-5" />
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
        <p className="text-muted-foreground text-sm mt-8">
          Rispondo in 24 ore • Consulenza gratuita • Nessun obbligo
        </p>
      </div>
    </section>
  );
};

export default FinalCTASection;
