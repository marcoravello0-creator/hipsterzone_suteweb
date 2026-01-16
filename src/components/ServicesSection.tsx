import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Pencil, Link } from "lucide-react";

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
    glowColor: "191 100% 50%", // cyan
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
    cta: "PRENOTA BRIEFING GRATUITO",
    ctaVariant: "neonOutline" as const,
    glowColor: "320 100% 50%", // magenta
    accentColor: "#ff00aa",
  },
  {
    icon: Link,
    title: "ACCESSORI",
    subtitle: "Dettagli che Parlano",
    description: "Patch ricamati, cinturini custom, catene, dettagli in metallo. Piccoli dettagli che trasformano il capo e lo rendono solo tuo.",
    details: [
      "Tempo: 1-2 settimane",
      "Range: €20-150",
      "Stile: Statement details"
    ],
    cta: "SCOPRI ACCESSORI",
    ctaVariant: "neonOutline" as const,
    glowColor: "191 100% 50%", // cyan
    accentColor: "#00d4ff",
  },
];

const ServicesSection = () => {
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
      id="services" 
      className="section-padding bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Background subtle pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(320 100% 50% / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(320 100% 50% / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px"
        }}
      />

      {/* Decorative lines between sections */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-20 bg-gradient-to-b from-[#00d4ff] to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 
            className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4"
            style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.5)" }}
          >
            COME <span 
              style={{ 
                color: "#00d4ff",
                textShadow: "0 0 20px hsl(191 100% 50% / 0.6), 0 0 40px hsl(191 100% 50% / 0.3)"
              }}
            >FUNZIONA</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tre percorsi per trasformare la tua identità visiva
          </p>
        </div>

        {/* Services grid - Equal width cards with PREMIUM styling */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group border-2 border-[#0f2f2f] bg-[#1a1a1a]/90 backdrop-blur-sm p-8 flex flex-col h-full transition-all duration-500 hover:-translate-y-4 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ 
                transitionDelay: `${0.15 * (index + 1)}s`,
                boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = service.accentColor;
                e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.6), 0 0 50px hsl(${service.glowColor} / 0.4)`;
                e.currentTarget.style.borderLeftWidth = "6px";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#0f2f2f";
                e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.5)";
                e.currentTarget.style.borderLeftWidth = "2px";
              }}
            >
              {/* Icon with glow */}
              <div 
                className="mb-6 group-hover:animate-icon-pulse transition-all duration-300"
                style={{ color: service.accentColor }}
              >
                <service.icon 
                  className="w-16 h-16" 
                  strokeWidth={1.5}
                  style={{
                    filter: `drop-shadow(0 0 10px ${service.accentColor}40)`
                  }}
                />
              </div>

              {/* Title with glow on hover */}
              <h3 
                className="font-display font-bold text-2xl text-foreground mb-2 transition-all duration-300 group-hover:text-opacity-100"
                style={{
                  textShadow: "none"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.textShadow = `0 0 20px ${service.accentColor}60`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.textShadow = "none";
                }}
              >
                {service.title}
              </h3>

              {/* Subtitle */}
              <p className="text-muted-foreground text-sm mb-4 font-display tracking-wide">
                {service.subtitle}
              </p>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>

              {/* Details with colored dots */}
              <ul className="space-y-3 mb-8">
                {service.details.map((detail) => (
                  <li key={detail} className="text-sm text-muted-foreground flex items-center gap-3">
                    <span 
                      className="w-2 h-2 flex-shrink-0"
                      style={{ backgroundColor: service.accentColor }}
                    />
                    {detail}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button 
                variant={service.ctaVariant} 
                className="w-full mt-auto"
                onClick={() => window.open("https://wa.me/393465296610", "_blank")}
                style={{
                  boxShadow: service.ctaVariant === "neonYellow" 
                    ? "0 0 20px hsl(60 100% 50% / 0.3)" 
                    : "none"
                }}
              >
                {service.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
