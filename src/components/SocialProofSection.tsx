import { Instagram, Star, Repeat, Users } from "lucide-react";

const stats = [
  {
    icon: Instagram,
    number: "1,318",
    title: "FOLLOWER",
    description: "Instagram",
    glowColor: "neon-magenta",
  },
  {
    icon: Star,
    number: "5.0",
    title: "STELLE",
    description: "Google Maps",
    glowColor: "neon-yellow",
  },
  {
    icon: Repeat,
    number: "50+",
    title: "REWORK REALIZZATI",
    description: "Pezzi unici",
    glowColor: "neon-cyan",
  },
  {
    icon: Users,
    number: "∞",
    title: "COMUNITÀ ALTERNATIVA",
    description: "Barber • Tattoo • Artist • Band",
    glowColor: "neon-cyan",
  },
];

const SocialProofSection = () => {
  return (
    <section id="social-proof" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className="group card-sharp p-8 text-center transition-all duration-300 hover:-translate-y-2 opacity-0 animate-fade-in"
              style={{ 
                animationDelay: `${0.1 * (index + 1)}s`,
                animationFillMode: "both"
              }}
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-12 h-12 mb-4 text-${stat.glowColor} group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-10 h-10" strokeWidth={1.5} />
              </div>

              {/* Number */}
              <div className={`font-display font-black text-4xl md:text-5xl text-${stat.glowColor} mb-2`}>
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
