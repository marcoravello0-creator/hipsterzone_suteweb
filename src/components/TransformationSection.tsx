import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import transformationImg from "@/assets/transformation-before-after.jpg";
import rework1 from "@/assets/gallery/rework-1.jpg";
import rework2 from "@/assets/gallery/rework-2.jpg";
import rework3 from "@/assets/gallery/rework-3.jpg";

const carouselImages = [
  { src: transformationImg, alt: "Giacca denim trasformata" },
  { src: rework1, alt: "Denim Phoenix rework" },
  { src: rework2, alt: "Leather Wings custom" },
  { src: rework3, alt: "Military Soul rework" },
];

const TransformationSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-scroll every 6 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    setIsAutoPlaying(false);
  };

  return (
    <section className="section-padding bg-background bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image carousel with diagonal cut */}
          <div 
            className="relative group"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="diagonal-cut border-2 border-secondary aspect-[4/5] bg-card overflow-hidden relative">
              {/* Images */}
              {carouselImages.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentIndex ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Neon border glow */}
              <div 
                className="absolute inset-0 border-2 border-secondary opacity-50 pointer-events-none"
                style={{ boxShadow: "inset 0 0 30px hsl(var(--neon-cyan) / 0.3)" }} 
              />

              {/* Navigation arrows (visible on hover) */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 border-2 border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:border-primary"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 border-2 border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:border-primary"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Progress dots */}
            <div className="flex justify-center gap-3 mt-6">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 transition-all duration-300 ${
                    index === currentIndex 
                      ? "bg-primary w-8" 
                      : "bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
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
              <Button 
                variant="neonOutline" 
                size="lg"
                onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
              >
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
