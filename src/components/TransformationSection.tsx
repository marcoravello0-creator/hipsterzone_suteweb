import { useState, useEffect, useRef } from "react";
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
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Auto-scroll every 6 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Intersection observer for scroll animations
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
    <section 
      ref={sectionRef}
      className="section-padding bg-[#1a1a1a] bg-grid-pattern relative overflow-hidden"
    >
      {/* Decorative glows */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-secondary/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 blur-[150px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image carousel with diagonal cut - SHARP edges */}
          <div 
            className={`relative group transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="diagonal-cut border-2 border-secondary aspect-[4/5] bg-[#0f2f2f] overflow-hidden relative animate-glow-border">
              {/* Images with cross-fade */}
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

              {/* Cyan neon border glow overlay */}
              <div 
                className="absolute inset-0 border-2 border-secondary pointer-events-none"
                style={{ boxShadow: "inset 0 0 40px hsl(191 100% 50% / 0.2)" }} 
              />

              {/* Navigation arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#1a1a1a]/90 border-2 border-[#0f2f2f] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:border-primary hover:shadow-[0_0_20px_hsl(60,100%,50%,0.4)]"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#1a1a1a]/90 border-2 border-[#0f2f2f] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:border-primary hover:shadow-[0_0_20px_hsl(60,100%,50%,0.4)]"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Progress dots - SHARP */}
            <div className="flex justify-center gap-4 mt-6">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 transition-all duration-300 ${
                    index === currentIndex 
                      ? "bg-primary w-10 shadow-[0_0_10px_hsl(60,100%,50%,0.5)]" 
                      : "bg-[#0f2f2f] w-6 hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            
            {/* Decorative accent - SHARP */}
            <div className="absolute -bottom-4 -right-4 w-28 h-28 border-2 border-primary -z-10" />
          </div>

          {/* Right: Poetic copy */}
          <div 
            className={`space-y-6 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="space-y-6 font-serif italic text-lg md:text-xl text-foreground leading-relaxed">
              <p>
                Ci sono cose che il tempo consuma.<br />
                E cose che il tempo trasforma.
              </p>
              
              <p>
                Questo non è un servizio di riparazione.<br />
                È un atto di memoria cucito sui tessuti.
              </p>
              
              <p>
                Io non faccio vestiti nuovi.<br />
                <span className="text-neon-yellow not-italic font-display font-bold text-2xl">
                  Trasformo storie in indumenti.
                </span><br />
                E li rendo tuoi.
              </p>
              
              <p>
                Non seguo trend. Non copio. Non replico.
              </p>
              
              <p>
                Ogni pezzo che lascio andare via non torna più.<br />
                <span className="text-secondary not-italic font-display font-semibold">
                  Perché è stato creato solo per TE.
                </span>
              </p>
            </div>

            <div className="pt-8">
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
