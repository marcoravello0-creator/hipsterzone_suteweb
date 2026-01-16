import { useEffect, useRef, useState } from "react";
import { MessageCircle, Users, Scissors, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "CONDIVIDI LA TUA IDEA",
    description: "Scrivi su WhatsApp/DM la tua idea oppure porta il capo in store. Niente di formale, solo una chiacchierata.",
    iconClass: "text-secondary",
    dotClass: "bg-secondary",
  },
  {
    icon: Users,
    number: "02",
    title: "PARLIAMO DEI DETTAGLI",
    description: "Discutiamo il tuo vision: colori, ispirazioni, dettagli. Voglio capire chi sei, non fare quello che penso.",
    iconClass: "text-accent",
    dotClass: "bg-accent",
  },
  {
    icon: Scissors,
    number: "03",
    title: "LA MAGIA ACCADE",
    description: "Trasformo il capo in quello che immagini. Tutto artigianale. Niente industriale. Solo mani e precisione.",
    iconClass: "text-secondary",
    dotClass: "bg-secondary",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "È TUTTO TUO",
    description: "Il pezzo finale è una dichiarazione. È solo tuo, per sempre. Quando lo indossi, il mondo sa chi sei.",
    iconClass: "text-primary",
    dotClass: "bg-primary",
  },
];

const ProcessSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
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

  // Animate timeline fill
  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 800);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      id="process" 
      className="section-padding bg-[#1a1a1a] bg-grid-pattern relative overflow-hidden"
    >
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/10 blur-[180px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-secondary/10 blur-[180px] -translate-y-1/2" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            IL <span className="text-neon-yellow">PROCESSO</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Come avviene la magia
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - Yellow neon that fills */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-[#0f2f2f] md:-translate-x-1/2">
            <div 
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary via-secondary to-accent transition-all duration-1000"
              style={{ height: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-12 md:space-y-20">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex items-start gap-8 md:gap-20 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ 
                  transitionDelay: `${0.2 * (index + 1)}s`,
                  transitionDuration: "0.7s"
                }}
              >
                {/* Timeline dot - SHARP */}
                <div className={`absolute left-8 md:left-1/2 w-5 h-5 ${step.dotClass} border-4 border-[#1a1a1a] md:-translate-x-1/2 z-10 transition-all duration-500 ${
                  index <= activeStep ? "shadow-[0_0_15px_currentColor]" : ""
                }`} />

                {/* Content card - SHARP */}
                <div className={`ml-20 md:ml-0 md:w-[45%] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="border-2 border-[#0f2f2f] bg-[#1a1a1a]/80 backdrop-blur-sm p-6 group hover:-translate-y-1 hover:border-secondary hover:shadow-[0_0_25px_hsl(191,100%,50%,0.3)] transition-all duration-300">
                    {/* Step number and icon */}
                    <div className="flex items-center gap-4 mb-4">
                      <span className={`font-display font-black text-4xl ${step.iconClass}`}>
                        {step.number}
                      </span>
                      <step.icon className={`w-10 h-10 ${step.iconClass} group-hover:animate-icon-pulse`} strokeWidth={1.5} />
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-xl text-foreground mb-3">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-[45%]" />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-20 pt-8 transition-all duration-700 delay-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <Button 
            variant="hero" 
            size="xl"
            onClick={() => window.open("https://wa.me/393465296610", "_blank")}
          >
            INIZIA IL TUO REWORK ORA
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
