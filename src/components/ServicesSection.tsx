import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Pencil, Link } from "lucide-react";
import CustomizerModal from "@/components/customizer/CustomizerModal";

const services = [
  {
    icon: Sparkles,
    title: "REWORK",
    subtitle: "Trasformo i Tuoi Capi",
    description: "Porti un capo che ami ma è rovinato o datato. Lo trasformo in qualcosa di nuovo mantenendo l'anima del pezzo.",
    details: [
      "Tempo: 2-3 settimane",
      "Range: €50-200",
      "Stile: Mantiene anima"
    ],
    cta: "SCRIVIMI IL MIO REWORK",
    ctaVariant: "neonYellow" as const,
    ctaAction: "whatsapp" as const,
    glowColor: "191 100% 50%",
    accentColor: "#00d4ff",
  },
  {
    icon: Pencil,
    title: "CUSTOM",
    subtitle: "Creo il Tuo Capo",
    description: "Hai un'idea precisa? Creiamo insieme un pezzo che sia solo tuo. Zero compromessi.",
    details: [
      "Tempo: 3-4 settimane",
      "Consulting: Gratuita",
      "Stile: Completamente tuo"
    ],
    cta: "CREA IL TUO DESIGN",
    ctaVariant: "neonYellow" as const,
    ctaAction: "customizer" as const,
    glowColor: "320 100% 50%",
    accentColor: "#ff00aa",
  },
  {
    icon: Link,
    title: "ACCESSORI",
    subtitle: "Dettagli che Parlano",
    description: "Patch ricamati, cinturini custom, catene, dettagli in metallo. Piccoli dettagli che trasformano il capo.",
    details: [
      "Tempo: 1-2 settimane",
      "Range: €20-150",
      "Stile: Statement details"
    ],
    cta: "SCOPRI ACCESSORI",
    ctaVariant: "neonOutline" as const,
    ctaAction: "whatsapp" as const,
    glowColor: "191 100% 50%",
    accentColor: "#00d4ff",
  },
];

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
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

  const handleCTAClick = (action: string) => {
    if (action === "customizer") {
      setIsCustomizerOpen(true);
    } else {
      window.open("https://wa.me/393465296610", "_blank");
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="services" 
      className="py-12 md:py-20 lg:py-28 px-4 md:px-10 bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Background subtle pattern - hidden on mobile */}
      <div 
        className="absolute inset-0 opacity-[0.02] hidden md:block"
        style={{
          backgroundImage: `
            linear-gradient(hsl(320 100% 50% / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(320 100% 50% / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px"
        }}
      />

      {/* Decorative line - hidden on mobile */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-16 md:h-20 bg-gradient-to-b from-[#00d4ff] to-transparent hidden md:block" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-10 md:mb-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 
            className="font-display font-bold text-2xl md:text-4xl lg:text-5xl text-foreground mb-3 md:mb-4"
            style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.5)" }}
          >
            COME <span 
              style={{ 
                color: "#00d4ff",
                textShadow: "0 0 20px hsl(191 100% 50% / 0.6), 0 0 40px hsl(191 100% 50% / 0.3)"
              }}
            >FUNZIONA</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg max-w-2xl mx-auto">
            Tre percorsi per trasformare la tua identità visiva
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group border-2 border-[#0f2f2f] bg-[#1a1a1a]/90 backdrop-blur-sm p-5 md:p-8 flex flex-col h-full transition-all duration-500 hover:-translate-y-4 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ 
                transitionDelay: `${0.1 * (index + 1)}s`,
                boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
              }}
            >
              {/* Icon with glow */}
              <div 
                className="mb-4 md:mb-6 group-hover:animate-icon-pulse transition-all duration-300"
                style={{ color: service.accentColor }}
              >
                <service.icon 
                  className="w-10 h-10 md:w-16 md:h-16" 
                  strokeWidth={1.5}
                  style={{
                    filter: `drop-shadow(0 0 10px ${service.accentColor}40)`
                  }}
                />
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-xl md:text-2xl text-foreground mb-1 md:mb-2">
                {service.title}
              </h3>

              {/* Subtitle */}
              <p className="text-muted-foreground text-xs md:text-sm mb-3 md:mb-4 font-display tracking-wide">
                {service.subtitle}
              </p>

              {/* Description */}
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-4 md:mb-6 flex-grow">
                {service.description}
              </p>

              {/* Details with colored dots */}
              <ul className="space-y-2 md:space-y-3 mb-5 md:mb-8">
                {service.details.map((detail) => (
                  <li key={detail} className="text-xs md:text-sm text-muted-foreground flex items-center gap-2 md:gap-3">
                    <span 
                      className="w-1.5 h-1.5 md:w-2 md:h-2 flex-shrink-0"
                      style={{ backgroundColor: service.accentColor }}
                    />
                    {detail}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button 
                variant={service.ctaVariant} 
                size="sm"
                className="w-full mt-auto text-xs md:text-sm"
                onClick={() => handleCTAClick(service.ctaAction)}
              >
                {service.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Customizer Modal */}
      <CustomizerModal 
        isOpen={isCustomizerOpen} 
        onClose={() => setIsCustomizerOpen(false)} 
      />
    </section>
  );
};

export default ServicesSection;
