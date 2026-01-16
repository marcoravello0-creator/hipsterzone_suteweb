import { MessageCircle, Users, Scissors, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "CONDIVIDI LA TUA IDEA",
    description: "Scrivi su WhatsApp/DM la tua idea oppure porta il capo in store. Niente di formale, solo una chiacchierata.",
    color: "secondary",
  },
  {
    icon: Users,
    number: "02",
    title: "PARLIAMO DEI DETTAGLI",
    description: "Discutiamo il tuo vision: colori, ispirazioni, dettagli. Voglio capire chi sei, non fare quello che penso.",
    color: "accent",
  },
  {
    icon: Scissors,
    number: "03",
    title: "LA MAGIA ACCADE",
    description: "Trasformo il capo in quello che immagini. Tutto artigianale. Niente industriale. Solo mani e precisione.",
    color: "secondary",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "È TUTTO TUO",
    description: "Il pezzo finale è una dichiarazione. È solo tuo, per sempre. Quando lo indossi, il mondo sa chi sei.",
    color: "primary",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="section-padding bg-background bg-grid-pattern relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/10 blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary/10 blur-[150px] -translate-y-1/2" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            IL <span className="text-neon-yellow">PROCESSO</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Come avviene la magia
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-border md:-translate-x-1/2">
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-accent" />
          </div>

          {/* Steps */}
          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex items-start gap-8 md:gap-16 opacity-0 animate-fade-in ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                style={{ 
                  animationDelay: `${0.2 * (index + 1)}s`,
                  animationFillMode: "both"
                }}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary border-4 border-background md:-translate-x-1/2 z-10" />

                {/* Content card */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                  <div className="card-sharp p-6 group hover:-translate-y-1 transition-transform duration-300">
                    {/* Step number and icon */}
                    <div className="flex items-center gap-4 mb-4">
                      <span className={`font-display font-black text-3xl text-${step.color}`}>
                        {step.number}
                      </span>
                      <step.icon className={`w-8 h-8 text-${step.color} group-hover:scale-110 transition-transform`} strokeWidth={1.5} />
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-lg text-foreground mb-3">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 pt-8">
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
