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
    accentColor: "secondary",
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
    accentColor: "accent",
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
    accentColor: "secondary",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            COME <span className="text-neon-cyan">FUNZIONA</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tre percorsi per trasformare la tua identità visiva
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group card-sharp p-8 flex flex-col h-full transition-all duration-300 hover:-translate-y-2 opacity-0 animate-fade-in"
              style={{ 
                animationDelay: `${0.15 * (index + 1)}s`,
                animationFillMode: "both"
              }}
            >
              {/* Icon */}
              <div className={`text-${service.accentColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-12 h-12" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-2xl text-foreground mb-2">
                {service.title}
              </h3>

              {/* Subtitle */}
              <p className="text-muted-foreground text-sm mb-4">
                {service.subtitle}
              </p>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>

              {/* Details */}
              <ul className="space-y-2 mb-8">
                {service.details.map((detail) => (
                  <li key={detail} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 bg-${service.accentColor}`} />
                    {detail}
                  </li>
                ))}
              </ul>

              {/* CTA */}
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
