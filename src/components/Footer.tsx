import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { LocationMap } from "@/components/ui/expand-map";

const Footer = () => {
  const openGoogleMaps = () => {
    window.open("https://maps.google.com/?q=Via+Fratelli+Melillo+1C,+Conversano,+BA,+Italy", "_blank");
  };

  return (
    <footer className="bg-[#0f2f2f] border-t-2 border-[#00d4ff]/30 py-10 md:py-16 px-4 md:px-6 relative overflow-hidden">
      {/* Geometric accent - hidden on mobile */}
      <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 border-l-2 border-b-2 border-[#ff00aa]/20 hidden md:block" />
      <div className="absolute bottom-0 left-0 w-20 md:w-24 h-20 md:h-24 border-r-2 border-t-2 border-[#00d4ff]/20 hidden md:block" />

      {/* Subtle grid pattern - hidden on mobile */}
      <div 
        className="absolute inset-0 opacity-[0.03] hidden md:block"
        style={{
          backgroundImage: `
            linear-gradient(hsl(191 100% 50% / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(191 100% 50% / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px"
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand - Left */}
          <div className="text-center sm:text-left">
            <div 
              className="inline-flex items-center justify-center w-14 h-14 md:w-20 md:h-20 border-2 border-primary bg-[#1a1a1a] mb-3 md:mb-4"
              style={{ boxShadow: "0 0 20px hsl(60 100% 50% / 0.3)" }}
            >
              <span 
                className="text-primary font-display font-black text-lg md:text-2xl"
                style={{ textShadow: "0 0 12px hsl(60 100% 50% / 0.6)" }}
              >
                HZ
              </span>
            </div>
            <h3 className="font-display font-bold text-lg md:text-xl text-foreground mb-1 md:mb-2">
              HIPSTER ZONE
            </h3>
            <p className="text-muted-foreground text-xs md:text-sm mb-2 md:mb-4">
              Creative Rework Laboratory
            </p>
            <p 
              className="font-serif italic text-xs md:text-sm"
              style={{ 
                color: "#ffff00",
                textShadow: "0 0 10px hsl(60 100% 50% / 0.4)"
              }}
            >
              "Creo storie da indossare."
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 md:mb-6 tracking-wider text-xs md:text-sm">
              CONTATTI
            </h4>
            <ul className="space-y-3 md:space-y-4">
              <li>
                <a 
                  href="tel:+393465296610" 
                  className="flex items-center gap-2 md:gap-3 text-foreground hover:text-primary transition-colors group text-sm md:text-base"
                >
                  <Phone className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  +39 346 529 6610
                </a>
              </li>
              <li>
                <a 
                  href="mailto:hipsterzone.conversano@gmail.com" 
                  className="flex items-center gap-2 md:gap-3 text-foreground hover:text-primary transition-colors group text-xs md:text-base break-all"
                >
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  <span className="break-all">hipsterzone.conversano@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/hipsterzone.conversano" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 md:gap-3 text-foreground hover:text-accent transition-colors group text-sm md:text-base"
                >
                  <Instagram className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                  @hipsterzone.conversano
                </a>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 md:mb-6 tracking-wider text-xs md:text-sm">
              LO STORE
            </h4>
            <a 
              href="https://maps.google.com/?q=Via+Fratelli+Melillo+1C,+Conversano,+BA,+Italy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 md:gap-3 text-foreground hover:text-secondary transition-colors group text-sm md:text-base"
            >
              <MapPin className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:text-secondary mt-0.5 flex-shrink-0 transition-colors" />
              <span>
                Via Fratelli Melillo 1C<br />
                70014 Conversano (BA)<br />
                Italia
              </span>
            </a>
          </div>

          {/* Interactive Map */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="font-display font-bold text-foreground mb-4 md:mb-6 tracking-wider text-xs md:text-sm">
              DOVE SIAMO
            </h4>
            <LocationMap 
              location="Conversano, BA"
              coordinates="40.9692° N, 17.1114° E"
              onOpenMaps={openGoogleMaps}
            />
          </div>
        </div>

        {/* Decorative line */}
        <div 
          className="h-[2px] mb-6 md:mb-8"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(191 100% 50% / 0.3), hsl(320 100% 50% / 0.3), transparent)"
          }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4 text-center md:text-left">
          <p className="text-muted-foreground text-xs md:text-sm">
            © {new Date().getFullYear()} Hipster Zone. Tutti i diritti riservati.
          </p>
          <p 
            className="text-xs md:text-sm font-serif italic"
            style={{ color: "#b0b0b0" }}
          >
            Ogni pezzo è unico. Ogni lavoro è una presa di posizione.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
