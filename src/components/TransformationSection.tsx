import { Button } from "@/components/ui/button";
import transformationImg from "@/assets/transformation-before-after.jpg";

const TransformationSection = () => {
  return (
    <section className="section-padding bg-background bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image with diagonal cut */}
          <div className="relative">
            <div className="diagonal-cut border-2 border-secondary aspect-[4/5] bg-card overflow-hidden group">
              <img 
                src={transformationImg} 
                alt="Giacca denim trasformata con dettagli custom" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Neon border glow on hover */}
              <div className="absolute inset-0 border-2 border-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                   style={{ boxShadow: "0 0 30px hsl(var(--neon-cyan) / 0.5)" }} />
            </div>
            
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-primary -z-10" />
          </div>

          {/* Right: Poetic copy */}
          <div className="space-y-6">
            <div className="space-y-6 font-serif italic text-lg md:text-xl text-foreground leading-relaxed">
              <p className="animate-fade-in" style={{ animationDelay: "0.1s", animationFillMode: "both" }}>
                Ci sono cose che il tempo consuma.<br />
                E cose che il tempo trasforma.
              </p>
              
              <p className="animate-fade-in" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
                Questo non è un servizio di riparazione.<br />
                È un atto di memoria cucito sui tessuti.
              </p>
              
              <p className="animate-fade-in" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
                Io non faccio vestiti nuovi.<br />
                <span className="text-neon-yellow not-italic font-display font-bold">
                  Trasformo storie in indumenti.
                </span><br />
                E li rendo tuoi.
              </p>
              
              <p className="animate-fade-in" style={{ animationDelay: "0.4s", animationFillMode: "both" }}>
                Non seguo trend. Non copio. Non replico.
              </p>
              
              <p className="animate-fade-in" style={{ animationDelay: "0.5s", animationFillMode: "both" }}>
                Ogni pezzo che lascio andare via non torna più.<br />
                <span className="text-secondary not-italic">
                  Perché è stato creato solo per TE.
                </span>
              </p>
            </div>

            <div className="pt-6 animate-fade-in" style={{ animationDelay: "0.6s", animationFillMode: "both" }}>
              <Button variant="neonOutline" size="lg">
                Vedi i Rework Realizzati
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationSection;
