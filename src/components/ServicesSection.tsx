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
    iconClass: "text-secondary",
    glowClass: "group-hover:border-secondary group-hover:shadow-[0_0_30px_hsl(191,100%,50%,0.5)]",
    dotClass: "bg-secondary",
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
    iconClass: "text-accent",
    glowClass: "group-hover:border-accent group-hover:shadow-[0_0_30px_hsl(320,100%,50%,0.5)]",
    dotClass: "bg-accent",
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
    iconClass: "text-secondary",
    glowClass: "group-hover:border-secondary group-hover:shadow-[0_0_30px_hsl(191,100%,50%,0.5)]",
    dotClass: "bg-secondary",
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
      className="section-padding bg-[#1a1a1a]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            COME <span className="text-neon-cyan">FUNZIONA</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tre percorsi per trasformare la tua identità visiva
          </p>
        </div>

        {/* Services grid - Equal width cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group border-2 border-[#0f2f2f] bg-[#1a1a1a]/80 backdrop-blur-sm p-8 flex flex-col h-full transition-all duration-500 hover:-translate-y-2 ${service.glowClass} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${0.15 * (index + 1)}s` }}
            >
              {/* Icon with pulse on hover */}
              <div className={`${service.iconClass} mb-6 group-hover:animate-icon-pulse`}>
                <service.icon className="w-14 h-14" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-2xl text-foreground mb-2">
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

              {/* Details */}
              <ul className="space-y-3 mb-8">
                {service.details.map((detail) => (
                  <li key={detail} className="text-sm text-muted-foreground flex items-center gap-3">
                    <span className={`w-2 h-2 ${service.dotClass} flex-shrink-0`} />
                    {detail}
                  </li>
                ))}
              </ul>

              {/* CTA - SHARP corners */}
              <Button 
                variant={service.ctaVariant} 
                className="w-full mt-auto"
                onClick={() => window.open("https://wa.me/393465296610", "_blank")}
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
