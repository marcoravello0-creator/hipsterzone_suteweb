import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { LocationMap } from "@/components/ui/expand-map";

const Footer = () => {
  const openGoogleMaps = () => {
    window.open("https://maps.google.com/?q=Via+Fratelli+Melillo+1C,+Conversano,+BA,+Italy", "_blank");
  };

  return (
    <footer className="bg-[#0f2f2f] border-t-2 border-[#00d4ff]/30 py-16 px-6 relative overflow-hidden">
      {/* Geometric accent */}
      <div className="absolute top-0 right-0 w-32 h-32 border-l-2 border-b-2 border-[#ff00aa]/20" />
      <div className="absolute bottom-0 left-0 w-24 h-24 border-r-2 border-t-2 border-[#00d4ff]/20" />

      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(191 100% 50% / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(191 100% 50% / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px"
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand - Left */}
          <div>
            <div 
              className="inline-flex items-center justify-center w-20 h-20 border-2 border-primary bg-[#1a1a1a] mb-4"
              style={{ boxShadow: "0 0 25px hsl(60 100% 50% / 0.3)" }}
            >
              <span 
                className="text-primary font-display font-black text-2xl"
                style={{ textShadow: "0 0 15px hsl(60 100% 50% / 0.6)" }}
              >
                HZ
              </span>
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              HIPSTER ZONE
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Creative Rework Laboratory
            </p>
            <p 
              className="font-serif italic text-sm"
              style={{ 
                color: "#ffff00",
                textShadow: "0 0 10px hsl(60 100% 50% / 0.4)"
              }}
            >
              "Creo storie da indossare."
            </p>
          </div>

          {/* Contact - Center */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-6 tracking-wider text-sm">
              CONTATTI
            </h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="tel:+393465296610" 
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                >
                  <Phone className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  +39 346 529 6610
                </a>
              </li>
              <li>
                <a 
                  href="mailto:hipsterzone.conversano@gmail.com" 
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                >
                  <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  hipsterzone.conversano@gmail.com
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/hipsterzone.conversano" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground hover:text-accent transition-colors group"
                >
                  <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                  @hipsterzone.conversano
                </a>
              </li>
            </ul>
          </div>

          {/* Address - Info */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-6 tracking-wider text-sm">
              LO STORE
            </h4>
            <a 
              href="https://maps.google.com/?q=Via+Fratelli+Melillo+1C,+Conversano,+BA,+Italy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-foreground hover:text-secondary transition-colors group"
            >
              <MapPin className="w-5 h-5 text-muted-foreground group-hover:text-secondary mt-1 flex-shrink-0 transition-colors" />
              <span>
                Via Fratelli Melillo 1C<br />
                70014 Conversano (BA)<br />
                Italia
              </span>
            </a>
          </div>

          {/* Interactive Map */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-6 tracking-wider text-sm">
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
          className="h-[2px] mb-8"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(191 100% 50% / 0.3), hsl(320 100% 50% / 0.3), transparent)"
          }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Hipster Zone. Tutti i diritti riservati.
          </p>
          <p 
            className="text-sm font-serif italic"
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
