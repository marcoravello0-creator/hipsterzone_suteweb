import { useEffect, useRef, useState } from "react";
import { Instagram, Star, Repeat, Users } from "lucide-react";

const stats = [
  {
    icon: Instagram,
    number: "1,318",
    title: "FOLLOWER",
    description: "Instagram",
    glowClass: "group-hover:border-accent group-hover:shadow-[0_0_30px_hsl(320,100%,50%,0.5)]",
    iconClass: "text-accent",
  },
  {
    icon: Star,
    number: "5.0",
    title: "STELLE",
    description: "Google Maps",
    glowClass: "group-hover:border-primary group-hover:shadow-[0_0_30px_hsl(60,100%,50%,0.5)]",
    iconClass: "text-primary",
  },
  {
    icon: Repeat,
    number: "50+",
    title: "REWORK REALIZZATI",
    description: "Pezzi unici",
    glowClass: "group-hover:border-secondary group-hover:shadow-[0_0_30px_hsl(191,100%,50%,0.5)]",
    iconClass: "text-secondary",
  },
  {
    icon: Users,
    number: "∞",
    title: "COMUNITÀ ALTERNATIVA",
    description: "Barber • Tattoo • Artist • Band",
    glowClass: "group-hover:border-secondary group-hover:shadow-[0_0_30px_hsl(191,100%,50%,0.5)]",
    iconClass: "text-secondary",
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
      className="section-padding bg-[#1a1a1a]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className={`group border-2 border-[#0f2f2f] bg-[#1a1a1a]/80 backdrop-blur-sm p-8 text-center transition-all duration-500 hover:-translate-y-2 ${stat.glowClass} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ 
                transitionDelay: `${0.15 * index}s`,
              }}
            >
              {/* Icon with pulse animation */}
              <div className={`inline-flex items-center justify-center w-14 h-14 mb-5 ${stat.iconClass} group-hover:animate-icon-pulse`}>
                <stat.icon className="w-12 h-12" strokeWidth={1.5} />
              </div>

              {/* Number - large, colored */}
              <div className={`font-display font-black text-4xl md:text-5xl ${stat.iconClass} mb-2`}>
                {stat.number}
              </div>

              {/* Title */}
              <div className="font-display font-bold text-sm text-foreground tracking-wider mb-1">
                {stat.title}
              </div>

              {/* Description */}
              <div className="text-sm text-muted-foreground">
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
