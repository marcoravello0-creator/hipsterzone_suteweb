import { Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t-2 border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="inline-flex items-center justify-center w-16 h-16 border-2 border-primary bg-background mb-4">
              <span className="text-primary font-display font-black text-xl">HZ</span>
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              HIPSTER ZONE
            </h3>
            <p className="text-muted-foreground text-sm">
              Creative Rework Laboratory
            </p>
            <p className="font-serif italic text-muted-foreground text-sm mt-4">
              "Creo storie da indossare."
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 tracking-wider">
              CONTATTI
            </h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="tel:+393465296610" 
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +39 346 529 6610
                </a>
              </li>
              <li>
                <a 
                  href="mailto:hipsterzone.conversano@gmail.com" 
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  hipsterzone.conversano@gmail.com
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/hipsterzone.conversano" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  @hipsterzone.conversano
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 tracking-wider">
              LO STORE
            </h4>
            <a 
              href="https://maps.google.com/?q=Via+Fratelli+Melillo+1C,+Conversano,+BA,+Italy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-muted-foreground hover:text-secondary transition-colors"
            >
              <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
              <span>
                Via Fratelli Melillo 1C<br />
                70014 Conversano (BA)<br />
                Italia
              </span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Hipster Zone. Tutti i diritti riservati.
          </p>
          <p className="text-muted-foreground text-sm font-serif italic">
            Ogni pezzo è unico. Ogni lavoro è una presa di posizione.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
