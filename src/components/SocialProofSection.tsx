import { useEffect, useRef, useState } from "react";
import { Instagram, Star, Repeat, Users } from "lucide-react";

const stats = [
  {
    icon: Instagram,
    number: "1,318",
    title: "FOLLOWER",
    description: "Instagram",
    glowColor: "320 100% 50%", // magenta
    borderClass: "hover:border-accent",
  },
  {
    icon: Star,
    number: "5.0",
    title: "STELLE",
    description: "Google Maps",
    glowColor: "60 100% 50%", // yellow
    borderClass: "hover:border-primary",
  },
  {
    icon: Repeat,
    number: "50+",
    title: "REWORK REALIZZATI",
    description: "Pezzi unici",
    glowColor: "191 100% 50%", // cyan
    borderClass: "hover:border-secondary",
  },
  {
    icon: Users,
    number: "∞",
    title: "COMUNITÀ ALTERNATIVA",
    description: "Barber • Tattoo • Artist • Band",
    glowColor: "191 100% 50%", // cyan
    borderClass: "hover:border-secondary",
  },
];

const SocialProofSection = () => {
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
      id="social-proof" 
      className="py-12 md:py-20 lg:py-24 px-4 md:px-10 bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Magenta accent line on left */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] md:w-[4px] bg-[#ff00aa]/40" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(191 100% 50% / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(191 100% 50% / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px"
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className={`group border-2 border-[#0f2f2f] bg-[#1a1a1a]/90 backdrop-blur-sm p-4 md:p-8 text-center transition-all duration-500 hover:-translate-y-3 ${stat.borderClass} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ 
                transitionDelay: `${0.1 * index}s`,
                boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
              }}
            >
              {/* Icon with pulse animation */}
              <div 
                className="inline-flex items-center justify-center w-10 h-10 md:w-14 md:h-14 mb-3 md:mb-5 group-hover:animate-icon-pulse transition-all duration-300"
                style={{ color: `hsl(${stat.glowColor})` }}
              >
                <stat.icon className="w-8 h-8 md:w-12 md:h-12" strokeWidth={1.5} />
              </div>

              {/* Number - large, with GLOW */}
              <div 
                className="font-display font-black text-2xl md:text-4xl lg:text-5xl mb-1 md:mb-2 transition-all duration-300"
                style={{ 
                  color: `hsl(${stat.glowColor})`,
                  textShadow: `0 0 15px hsl(${stat.glowColor} / 0.5), 0 0 30px hsl(${stat.glowColor} / 0.3)`
                }}
              >
                {stat.number}
              </div>

              {/* Title */}
              <div className="font-display font-bold text-[10px] md:text-sm text-foreground tracking-wider mb-0.5 md:mb-1">
                {stat.title}
              </div>

              {/* Description */}
              <div className="text-[10px] md:text-sm text-muted-foreground">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
