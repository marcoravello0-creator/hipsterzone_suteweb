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
    }, 600);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      id="process" 
      className="section-padding bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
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

      {/* Decorative glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 blur-[200px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/10 blur-[200px] -translate-y-1/2" />

      {/* Cyan accent on right */}
      <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#00d4ff]/40 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 
            className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4"
            style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.5)" }}
          >
            IL <span 
              style={{ 
                color: "#ffff00",
                textShadow: "0 0 20px hsl(60 100% 50% / 0.6), 0 0 40px hsl(60 100% 50% / 0.3)"
              }}
            >PROCESSO</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Come avviene la magia
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - fills with color */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-[#0f2f2f] md:-translate-x-1/2">
            <div 
              className="absolute top-0 left-0 right-0 transition-all duration-1000 ease-out"
              style={{ 
                height: `${((activeStep + 1) / steps.length) * 100}%`,
                background: "linear-gradient(180deg, #00d4ff, #ff00aa, #ffff00)",
                boxShadow: "0 0 15px hsl(60 100% 50% / 0.5)"
              }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex items-start gap-8 md:gap-16 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ 
                  transitionDelay: `${0.2 * (index + 1)}s`,
                  transitionDuration: "0.7s"
                }}
              >
                {/* Timeline dot - glows when active */}
                <div 
                  className="absolute left-8 md:left-1/2 w-6 h-6 border-4 border-[#1a1a1a] md:-translate-x-1/2 z-10 transition-all duration-500"
                  style={{ 
                    backgroundColor: step.accentColor,
                    boxShadow: index <= activeStep ? `0 0 25px ${step.accentColor}` : "none"
                  }}
                />

                {/* Content card - PREMIUM with shadow */}
                <div className={`ml-20 md:ml-0 md:w-[45%] ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div 
                    className="border-2 border-[#0f2f2f] bg-[#1a1a1a]/90 backdrop-blur-sm p-8 group hover:-translate-y-2 transition-all duration-300"
                    style={{
                      boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
                      borderLeftWidth: "6px",
                      borderLeftColor: step.accentColor + "40"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = step.accentColor;
                      e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${step.accentColor}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#0f2f2f";
                      e.currentTarget.style.borderLeftColor = step.accentColor + "40";
                      e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.5)";
                    }}
                  >
                    {/* Step number and icon */}
                    <div className="flex items-center gap-4 mb-4">
                      <span 
                        className="font-display font-black text-5xl"
                        style={{ 
                          color: step.accentColor,
                          textShadow: `0 0 20px ${step.accentColor}60`
                        }}
                      >
                        {step.number}
                      </span>
                      <step.icon 
                        className="w-12 h-12 group-hover:animate-icon-pulse" 
                        strokeWidth={1.5}
                        style={{ 
                          color: step.accentColor,
                          filter: `drop-shadow(0 0 8px ${step.accentColor}50)`
                        }}
                      />
                    </div>

                    {/* Title */}
                    <h3 
                      className="font-display font-bold text-xl text-foreground mb-3"
                      style={{ textShadow: "1px 2px 10px rgba(0,0,0,0.5)" }}
                    >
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
        <div className={`text-center mt-24 transition-all duration-700 delay-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <Button 
            variant="hero" 
            size="xl"
            onClick={() => window.open("https://wa.me/393465296610", "_blank")}
            style={{
              boxShadow: "0 0 40px hsl(60 100% 50% / 0.5), 0 15px 50px rgba(0,0,0,0.5)"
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
