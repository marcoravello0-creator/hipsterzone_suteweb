import { useEffect, useRef, useState } from "react";
import { MessageCircle, Users, Scissors, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "CONDIVIDI LA TUA IDEA",
    description: "Scrivi su WhatsApp/DM la tua idea oppure porta il capo in store. Niente di formale, solo una chiacchierata.",
    accentColor: "#00d4ff",
  },
  {
    icon: Users,
    number: "02",
    title: "PARLIAMO DEI DETTAGLI",
    description: "Discutiamo il tuo vision: colori, ispirazioni, dettagli. Voglio capire chi sei, non fare quello che penso.",
    accentColor: "#ff00aa",
  },
  {
    icon: Scissors,
    number: "03",
    title: "LA MAGIA ACCADE",
    description: "Trasformo il capo in quello che immagini. Tutto artigianale. Niente industriale. Solo mani e precisione.",
    accentColor: "#00d4ff",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "È TUTTO TUO",
    description: "Il pezzo finale è una dichiarazione. È solo tuo, per sempre. Quando lo indossi, il mondo sa chi sei.",
    accentColor: "#ffff00",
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
      { threshold: 0.1 }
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
    }, 600);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      id="process" 
      className="py-12 md:py-20 lg:py-28 px-4 md:px-10 bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Background pattern - hidden on mobile */}
      <div 
        className="absolute inset-0 opacity-[0.02] hidden md:block"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 100px,
              hsl(191 100% 50% / 0.3) 100px,
              hsl(191 100% 50% / 0.3) 101px
            )
          `
        }}
      />

      {/* Decorative glows - smaller on mobile */}
      <div className="absolute top-1/2 left-0 w-48 md:w-96 h-48 md:h-96 bg-accent/10 blur-[150px] md:blur-[200px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-48 md:w-96 h-48 md:h-96 bg-secondary/10 blur-[150px] md:blur-[200px] -translate-y-1/2" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-12 md:mb-20 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 
            className="font-display font-bold text-2xl md:text-4xl lg:text-5xl text-foreground mb-3 md:mb-4"
            style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.5)" }}
          >
            IL <span 
              style={{ 
                color: "#ffff00",
                textShadow: "0 0 20px hsl(60 100% 50% / 0.6), 0 0 40px hsl(60 100% 50% / 0.3)"
              }}
            >PROCESSO</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg">
            Come avviene la magia
          </p>
        </div>

        {/* Timeline - simplified for mobile */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-1 bg-[#0f2f2f] md:-translate-x-1/2">
            <div 
              className="absolute top-0 left-0 right-0 transition-all duration-1000 ease-out"
              style={{ 
                height: `${((activeStep + 1) / steps.length) * 100}%`,
                background: "linear-gradient(180deg, #00d4ff, #ff00aa, #ffff00)",
                boxShadow: "0 0 10px hsl(60 100% 50% / 0.4)"
              }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-8 md:space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex items-start gap-4 md:gap-16 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ 
                  transitionDelay: `${0.15 * (index + 1)}s`,
                  transitionDuration: "0.7s"
                }}
              >
                {/* Timeline dot */}
                <div 
                  className="absolute left-5 md:left-1/2 w-4 h-4 md:w-6 md:h-6 border-3 md:border-4 border-[#1a1a1a] md:-translate-x-1/2 z-10 transition-all duration-500 -translate-x-1/2"
                  style={{ 
                    backgroundColor: step.accentColor,
                    boxShadow: index <= activeStep ? `0 0 20px ${step.accentColor}` : "none"
                  }}
                />

                {/* Content card */}
                <div className={`ml-10 md:ml-0 md:w-[45%] ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div 
                    className="border-2 border-[#0f2f2f] bg-[#1a1a1a]/90 backdrop-blur-sm p-4 md:p-8 group hover:-translate-y-1 transition-all duration-300"
                    style={{
                      boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
                      borderLeftWidth: "4px",
                      borderLeftColor: step.accentColor + "40"
                    }}
                  >
                    {/* Step number and icon */}
                    <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                      <span 
                        className="font-display font-black text-3xl md:text-5xl"
                        style={{ 
                          color: step.accentColor,
                          textShadow: `0 0 15px ${step.accentColor}50`
                        }}
                      >
                        {step.number}
                      </span>
                      <step.icon 
                        className="w-8 h-8 md:w-12 md:h-12 group-hover:animate-icon-pulse" 
                        strokeWidth={1.5}
                        style={{ 
                          color: step.accentColor,
                          filter: `drop-shadow(0 0 6px ${step.accentColor}40)`
                        }}
                      />
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-base md:text-xl text-foreground mb-2 md:mb-3">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Empty space for alternating layout - desktop only */}
                <div className="hidden md:block md:w-[45%]" />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-12 md:mt-24 transition-all duration-700 delay-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <Button 
            variant="hero" 
            size="lg"
            className="w-full sm:w-auto text-sm md:text-base"
            onClick={() => window.open("https://wa.me/393465296610", "_blank")}
            style={{
              boxShadow: "0 0 30px hsl(60 100% 50% / 0.4), 0 10px 40px rgba(0,0,0,0.4)"
            }}
          >
            INIZIA IL TUO REWORK ORA
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
