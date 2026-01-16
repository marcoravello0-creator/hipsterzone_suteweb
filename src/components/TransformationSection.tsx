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
      id="transformation"
      className="py-12 md:py-20 lg:py-28 px-4 md:px-10 lg:px-16 bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Background pattern - visible on mobile too */}
      <div 
        className="absolute inset-0 opacity-[0.02] md:opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, hsl(191 100% 50% / 0.3) 1px, transparent 1px),
            linear-gradient(-45deg, hsl(191 100% 50% / 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px"
        }}
      />

      {/* Cyan accent line on right - smaller on mobile */}
      <div className="absolute right-0 top-[15%] bottom-[15%] w-[2px] bg-gradient-to-b from-transparent via-[#00d4ff]/40 to-transparent" />
      
      {/* Magenta accent line on left - mobile only */}
      <div className="absolute left-0 top-[20%] bottom-[20%] w-[2px] md:w-[3px] bg-gradient-to-b from-transparent via-[#ff00aa]/40 to-transparent" />

      {/* Decorative glows - visible on mobile */}
      <div className="absolute top-0 left-0 w-40 md:w-96 h-40 md:h-96 bg-secondary/20 blur-[80px] md:blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-40 md:w-96 h-40 md:h-96 bg-accent/20 blur-[80px] md:blur-[180px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-[#ffff00]/5 blur-[100px] md:blur-[200px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* RESPONSIVE layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left: Image carousel */}
          <div 
            className={`lg:col-span-7 relative group transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div 
              className="diagonal-cut border-3 md:border-4 border-[#00d4ff] aspect-[4/5] bg-[#0f2f2f] overflow-hidden relative"
              style={{
                boxShadow: `
                  0 0 20px hsl(191 100% 50% / 0.3),
                  0 15px 40px rgba(0,0,0,0.5),
                  inset 0 0 40px hsl(191 100% 50% / 0.1)
                `
              }}
            >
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

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/60 via-transparent to-transparent" />

              {/* Navigation arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 bg-[#1a1a1a]/90 border-2 border-[#0f2f2f] flex items-center justify-center opacity-70 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 hover:border-primary hover:shadow-[0_0_25px_hsl(60,100%,50%,0.5)]"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5 md:w-7 md:h-7" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 bg-[#1a1a1a]/90 border-2 border-[#0f2f2f] flex items-center justify-center opacity-70 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 hover:border-primary hover:shadow-[0_0_25px_hsl(60,100%,50%,0.5)]"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5 md:w-7 md:h-7" />
              </button>
            </div>

            {/* Progress dots */}
            <div className="flex justify-center gap-3 md:gap-4 mt-5 md:mt-8">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 md:h-3 transition-all duration-300 ${
                    index === currentIndex 
                      ? "bg-primary w-8 md:w-12" 
                      : "bg-[#0f2f2f] w-5 md:w-8 hover:bg-muted-foreground"
                  }`}
                  style={index === currentIndex ? {
                    boxShadow: "0 0 15px hsl(60 100% 50% / 0.6)"
                  } : {}}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            
            {/* Decorative accent - visible on mobile too */}
            <div 
              className="absolute -bottom-3 -right-3 md:-bottom-6 md:-right-6 w-16 md:w-32 h-16 md:h-32 border-2 border-primary -z-10"
              style={{ boxShadow: "0 0 15px hsl(60 100% 50% / 0.3)" }}
            />
            {/* Second decorative frame */}
            <div 
              className="absolute -top-2 -left-2 md:-top-4 md:-left-4 w-12 md:w-24 h-12 md:h-24 border-2 border-[#00d4ff]/50 -z-10"
              style={{ boxShadow: "0 0 10px hsl(191 100% 50% / 0.2)" }}
            />
          </div>

          {/* Right: Poetic copy */}
          <div 
            className={`lg:col-span-5 lg:pl-8 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="space-y-4 md:space-y-8 font-serif italic text-base md:text-xl text-foreground leading-relaxed">
              <p className="relative pl-4 md:pl-6 border-l-3 md:border-l-4 border-[#00d4ff]/50">
                Ci sono cose che il tempo consuma.<br />
                E cose che il tempo <span className="text-[#00d4ff] not-italic font-semibold">trasforma</span>.
              </p>
              
              <p className="text-sm md:text-xl">
                Questo non è un servizio di riparazione.<br />
                È un atto di <span className="text-[#ff00aa]">memoria</span> cucito sui tessuti.
              </p>
              
              <p className="text-base md:text-2xl">
                Io non faccio vestiti nuovi.<br />
                <span 
                  className="not-italic font-display font-bold text-xl md:text-3xl block mt-2"
                  style={{
                    color: "#ffff00",
                    textShadow: "0 0 15px rgba(255,255,0,0.6), 0 0 30px rgba(255,255,0,0.3)"
                  }}
                >
                  Trasformo storie in indumenti.
                </span>
                <span className="block mt-2 text-sm md:text-xl">E li rendo tuoi.</span>
              </p>
              
              <p className="text-sm md:text-xl">
                Non seguo trend. Non copio. Non replico.
              </p>
              
              <p className="text-muted-foreground text-sm md:text-lg">
                Ogni pezzo che lascio andare via non torna più.<br />
                <span className="text-[#00d4ff] not-italic font-display font-semibold">
                  Perché è stato creato solo per TE.
                </span>
              </p>
            </div>

            <div className="pt-6 md:pt-10">
              <Button 
                variant="neonOutline" 
                size="default"
                className="w-full sm:w-auto"
                onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
                style={{
                  boxShadow: "0 5px 30px rgba(0,0,0,0.4)"
                }}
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
